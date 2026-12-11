/* Modules shared by the public desktop and mobile demo. */
(() => {
  const base = new URL(".", document.currentScript.src);
  const modules = [
    "ledger.js?v=2026-09-07-07",
    "additions.js?v=2026-09-07-07",
    "awards.js?v=2026-09-07-07",
    "objects.js?v=2026-09-07-07",
    "assistant.js?v=20261212-access",
    "counterparties.js?v=2026-10-14-01",
    "customers.js?v=2026-10-13-01",
    "crews.js?v=2026-10-23-01",
    "cusworks.js?v=2026-10-23-02",
    "installers.js?v=2026-10-26-03",
    "refs.js?v=2026-10-23-01",
    "orgs.js?v=2026-10-02-02",
    "grid.js?v=2026-09-16-01",
    "materials.js?v=2026-10-22-11",
    "settings.js?v=2026-10-22-11",
    "staff.js?v=2026-10-26-03",
    "works.js?v=2026-10-22-11",
    "pto.js?v=2026-10-23-07",
    "contract.js?v=2026-10-20-01",
    "sites.js?v=2026-10-26-06",
    "tender.js?v=2026-10-09-01",
    "suppliers.js?v=2026-10-14-02",
    "snab.js?v=2026-10-26-06",
    "finance.js?v=2026-10-12-01",
    "files.js?v=2026-10-23-09",
    "registry.js?v=2026-10-15-01",
    "letters.js?v=2026-10-15-01",
    "ratingdata.js?v=2026-10-22-11",
    "learn.js?v=2026-10-03-01",
    "nexus.js?v=2026-10-20-03",
    "wg.js?v=2026-10-22-51",
    "issues.js?v=2026-10-26-05",
    "faq.js?v=2026-10-23-06",
    "tasks.js?v=2026-10-23-01",
    "req.js?v=2026-10-23-02",
    "demo-ai.js?v=20261130"
  ];
  const styles = [...document.querySelectorAll("[data-demo-module-style]")];
  const stylesBySection = {msg: [], tsk: ["tasks"], iss: ["issues"], me: ["profile"],
    tv: [], emp: ["ratingdata"], ref: ["page", "registry"], sit: ["page", "pto", "contract", "registry"],
    drw: ["demo-ai"], tkp: ["demo-ai"], lrn: ["learn"], snb: ["page", "snab", "suppliers"],
    let: ["page", "letters", "registry"], fin: ["page", "finance"], wg: ["wg"], req: ["req"],
    tnd: ["page", "contract", "pto"], fil: ["page"], cnt: ["page"], wrk: ["page"], obj: ["page"]};
  function showStyles(names) {
    for (const placeholder of styles) {
      if (!placeholder.isConnected) continue;
      const url = new URL(placeholder.dataset.demoModuleStyle, location.href);
      const name = url.pathname.split("/").at(-1).replace(/\.css$/, "");
      if (names && !names.includes(name)) continue;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url.href;
      placeholder.replaceWith(link);
    }
  }
  let loaded;
  function load() {
    showStyles();
    if (!loaded) loaded = Promise.all(modules.map(file => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = false;
      script.src = new URL(file, base).href;
      script.onload = resolve;
      script.onerror = () => reject(new Error(file));
      document.head.append(script);
    }))).then(() => document.dispatchEvent(new Event("karkas:modules"))).catch(error => {
      window.KARKAS_DEMO.notify("Не удалось загрузить часть демо: " + error.message);
    });
    return loaded;
  }
  window.KARKAS_DEMO.loadModules = load;
  window.KARKAS_DEMO.showStyles = id => showStyles(stylesBySection[id] || []);
  window.KARKAS_DEMO.showStyles(document.documentElement.dataset.sec);
  // The full comparison tools are needed only after a visitor chooses a section
  // that uses them. Keep the primary messaging and work screens interactive.
  const basic = ["msg", "tv", "me"];
  function activate(id) {
    window.KARKAS_DEMO.showStyles(id);
    if (!basic.includes(id)) load();
  }
  document.addEventListener("karkas:section", event => activate(event.detail));
  if (document.documentElement.dataset.sec) activate(document.documentElement.dataset.sec);
  const actions = ["#askBtn", "#nexusBtn", "#rtOpen", "[data-rt-open]", "#faqBtn", "#bugBtn"];
  let ready = false;
  document.addEventListener("karkas:modules", () => { ready = true; }, {once: true});
  document.addEventListener("click", event => {
    const control = event.target.closest(actions.join(","));
    if (!control || ready) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    load().then(() => { if (ready && control.isConnected) control.click(); });
  }, true);
  document.addEventListener("pointerenter", event => {
    if (event.target instanceof Element && event.target.closest(actions.join(","))) load();
  }, true);
  document.addEventListener("keydown", event => {
    if (ready || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
    event.preventDefault();
    load().then(() => { if (ready) window.ASSIST.open(); });
  });
})();
