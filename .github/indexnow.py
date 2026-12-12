"""Report only sitemap pages changed in this deployment of ii41.ru."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from xml.etree import ElementTree

HOST = "ii41.ru"
ROOT = f"https://{HOST}"


def candidates(files):
    for entry in ElementTree.parse("sitemap.xml").iterfind("./{*}url/{*}loc"):
        url = entry.text
        if not re.fullmatch(r"https://ii41\.ru/(?:[a-z0-9-]+/)*", url):
            continue
        path = url[len(ROOT) + 1:] + "index.html"
        if path not in files:
            continue
        html = Path(path).read_text(encoding="utf-8")
        if (f'rel="canonical" href="{url}"' not in html or
                re.search(r'<meta\b[^>]*\bnoindex\b', html, re.I)):
            continue
        yield url, path


def published(url, path):
    try:
        with urlopen(Request(url, headers={"Cache-Control": "no-cache"}), timeout=12) as res:
            return res.geturl() == url and res.read() == Path(path).read_bytes()
    except (OSError, URLError):
        return False


def main():
    key = os.environ.get("II41_INDEXNOW_KEY", "")
    if not re.fullmatch("[0-9a-f]{32}", key):
        sys.exit("Missing or invalid verification key")
    marker = key + ".txt"
    if sys.argv[1] == "prepare":
        Path(marker).write_text(key, encoding="utf-8")
        return
    if sys.argv[1] != "notify":
        sys.exit("Unknown command")
    previous = os.environ["BEFORE"]
    if not re.fullmatch("[0-9a-f]{40}", previous):
        sys.exit("Missing previous Git revision")
    changed = subprocess.check_output(
        ["git", "diff", "--name-only", "--diff-filter=AM", previous, "HEAD", "--"],
        text=True,
    ).splitlines()
    pages = dict(candidates(set(changed)))
    if not pages:
        print("No changed canonical pages in the II41 sitemap.")
        return
    checks = {ROOT + "/" + marker: marker, **pages}
    for attempt in range(6):
        checks = {u: p for u, p in checks.items() if not published(u, p)}
        if not checks:
            break
        if attempt < 5:
            time.sleep(12)
    if checks:
        sys.exit("Published files do not yet match this deployment. Nothing sent.")
    data = {"host": HOST, "key": key, "urlList": list(pages)}
    req = Request("https://api.indexnow.org/indexnow", data=json.dumps(data).encode(),
                  headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urlopen(req, timeout=30) as res:
            status = res.status
    except HTTPError as exc:
        sys.exit(f"IndexNow HTTP {exc.code}")
    if status not in (200, 202):
        sys.exit(f"Unexpected IndexNow HTTP {status}")
    summary = f"IndexNow HTTP {status} — {len(pages)} URLs. Indexing unconfirmed."
    print(summary, *pages, sep="\n")
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
        print(summary, "", *[f"- {url}" for url in pages], sep="\n", file=file)


if __name__ == "__main__":
    main()
