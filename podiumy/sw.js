// Only the public landing page and its first screen. Never intercept media, range or external requests.
const root = self.registration.scope;
const store = "ural-podium-shell-1";
const shell = new Set([
  "", "hero.css?v=21", "content.css?v=24", "hero.js?v=21", "content.js?v=21",
  ...["chevrolet-niva-centered-1050.avif","chevrolet-niva-centered-1650.avif","logo.avif","logo.webp",
    "gallery-kit-720.avif","gallery-kit.avif","gallery-kit-720.webp","gallery-kit.webp","niva-review.avif",
    "thumb-speaker.webp?v=8","thumb-empty.webp?v=8","onest-ui.woff2","onest-cyrillic.woff2","icon.webp"
  ].map(name => "assets/" + name)
].map(name => root + name));

self.addEventListener("install", event => {
  // Reuse the browser's existing responses. Missing variants must not consume any data.
  event.waitUntil(caches.open(store).then(cache => Promise.allSettled([...shell].map(async url => {
    const response = await fetch(url, {cache:"only-if-cached", mode:"same-origin", redirect:"error"});
    if (response.status === 200) await cache.put(url, response);
  }))));
});

async function savedPage(response) {
  const text = await response.text();
  const notice = '<aside class="saved-page" role="status">Показана сохранённая версия. Для видео нужна связь. <a href="./">Обновить</a></aside>';
  return new Response(text.replace("<body>", "<body>" + notice), {
    headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}
  });
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("Range") || !req.url.startsWith(root)) return;
  const page = req.mode === "navigate" && req.url.split("?")[0] === root;
  if (!page && !shell.has(req.url)) return;
  const key = page ? root : req.url;
  const network = fetch(req);
  // Keep the most recent successful public response. Never save a URL containing visitor parameters.
  event.waitUntil(network.then(response => {
    if (response.status !== 200 || response.redirected || req.url !== key) return;
    const copy = response.clone();
    return caches.open(store).then(cache => cache.put(key, copy));
  }).catch(() => {}));
  event.respondWith((async () => {
    const cached = await caches.match(key, {cacheName:store}).catch(() => null);
    if (!cached) return network;
    let timer;
    const timeout = new Promise(resolve => {timer = setTimeout(resolve, page ? 2600 : 1600);});
    const result = await Promise.race([network, timeout]).catch(() => null);
    clearTimeout(timer);
    if (result && result.status < 500) return result;
    return page ? savedPage(cached) : cached;
  })());
});
