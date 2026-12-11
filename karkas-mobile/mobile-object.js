(() => {
  "use strict";
  if (!document.body.classList.contains("mobile-demo")) return;

  // These are the linked records of the sample building in the public demo.
  const siteId = "s-6690dcffd1";
  const supplyId = "f-d54d42c3c3ed";
  const rowId = "q-fa826e303de0";
  const site = document.getElementById("sec-sit");
  const supply = document.getElementById("snbMain");
  const drawings = document.getElementById("sec-drw");
  if (!site || !supply || !drawings) return;

  let expanded = false;
  let selected = "";
  let originTab = "contract";
  let destination = "";
  const section = () => document.documentElement.dataset.sec;
  const isSite = () => typeof SITES === "object" && SITES.current()?.id === siteId && SITES.current()?.mode === "obj";

  function renderCutaway() {
    const body = site.querySelector(".pg-body");
    if (!isSite() || !body || !site.querySelector(".pg-tabs [data-tab]") || body.querySelector(".mo-cut")) return;
    const details = document.createElement("details");
    details.className = "mo-cut";
    details.open = expanded;
    details.innerHTML = `
      <summary><span class="mo-icon" aria-hidden="true">◇</span> Разрез объекта <span class="mo-chevron" aria-hidden="true"></span></summary>
      <div class="mo-figure">
        <img src="/karkas-mobile/section.webp" width="900" height="600" alt="Разрез этажа. На стене слева чертёж, справа два распределительных шкафа." loading="lazy">
        <button type="button" class="mo-pin mo-equipment" data-mo-node="equipment">Щитовая</button>
        <button type="button" class="mo-pin mo-drawing" data-mo-node="drawing">Чертёж</button>
      </div>`;
    if (selected) details.querySelector(`[data-mo-node="${selected}"]`).classList.add("mo-selected");
    body.prepend(details);
    details.addEventListener("toggle", () => { if (details.isConnected) expanded = details.open; });
    if (destination === "drawing" && SITES.current().tab === "pto") {
      const back = returnButton();
      details.before(back);
      back.addEventListener("click", returnToCutaway);
      prepareSheets(body.querySelector("#ptoHost"), back);
    }
  }

  function returnButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mo-return";
    button.textContent = "‹ К разрезу объекта";
    return button;
  }

  function prepareSheets(pto, back) {
    if (!pto) return;
    const watch = new MutationObserver(ready);
    const timeout = setTimeout(() => watch.disconnect(), 6000);
    function ready() {
      const sheets = pto.querySelector('[data-view="sheets"]');
      if (!sheets) return;
      watch.disconnect();
      clearTimeout(timeout);
      if (!pto.isConnected || destination !== "drawing") return;
      if (!sheets.classList.contains("on")) sheets.click();
      if (!pto.querySelector(".pg-empty") || back.nextElementSibling?.classList.contains("mo-sample")) return;
      const example = document.createElement("button");
      example.type = "button";
      example.className = "mo-sample";
      example.textContent = "Открыть учебный чертёж";
      back.after(example);
      example.addEventListener("click", () => {
        destination = "drawing-example";
        openSection("drw");
        drawingReturn();
      });
    }
    watch.observe(pto, {childList: true, subtree: true});
    ready();
  }

  function drawingReturn() {
    if (section() !== "drw" || destination !== "drawing-example" || drawings.querySelector(".mo-return")) return;
    const back = returnButton();
    drawings.prepend(back);
    back.addEventListener("click", returnToCutaway);
  }

  function returnToCutaway() {
    destination = "";
    expanded = true;
    if (section() !== "sit") openSection("sit");
    const previousTab = site.querySelector(`[data-tab="${originTab}"]`);
    if (previousTab && !previousTab.classList.contains("on")) previousTab.click();
    site.querySelectorAll(".mo-return, .mo-sample").forEach(button => button.remove());
    drawings.querySelector(".mo-return")?.remove();
    renderCutaway();
    const details = site.querySelector(".mo-cut");
    if (!details) return;
    details.open = true;
    const pin = details.querySelector(`[data-mo-node="${selected}"]`);
    pin?.classList.add("mo-selected");
    pin?.focus({preventScroll: true});
    details.scrollIntoView({block: "nearest"});
  }

  function showOffers() {
    // open() schedules the platform's own data load. Listen just until the
    // requested calculation renders, including when a previous filter hid it.
    const watch = new MutationObserver(openPosition);
    const timeout = setTimeout(() => {
      watch.disconnect();
      if (destination === "equipment" && section() === "snb") {
        window.KARKAS_DEMO?.notify("Откройте позицию ВРУ в проработке объекта.");
      }
    }, 6000);
    function stop() { clearTimeout(timeout); watch.disconnect(); }
    function openPosition() {
      if (section() !== "snb" || destination !== "equipment") return stop();
      if (SNAB.current()?.id !== siteId || !supply.querySelector("#snbRq")) return;
      const position = supply.querySelector(`[data-row="${rowId}"] .snb-position`);
      if (position) {
        stop();
        position.click();
        const card = document.querySelector(".snb-position-card");
        if (card && !card.querySelector(".mo-return")) {
          const back = returnButton();
          card.prepend(back);
          const draft = [...card.querySelectorAll("textarea, input")];
          card.addEventListener("input", () => {
            back.hidden = draft.some(field => field.value !== field.defaultValue);
          });
          back.addEventListener("click", () => {
            card.querySelector("#spClose").click();
            returnToCutaway();
          });
        }
        return;
      }
      const search = supply.querySelector("#snbRq");
      if (search.value) {
        search.value = "";
        search.dispatchEvent(new Event("input", {bubbles: true}));
      }
      supply.querySelector('[data-rf=""]:not(.on)')?.click();
    }
    SNAB.open(supplyId, "proc");
    watch.observe(supply, {childList: true, subtree: true});
    openPosition();
  }

  function offerReturn() {
    if (section() !== "snb" || destination !== "equipment" || SNAB.current()?.id !== siteId) return;
    const header = supply.querySelector(".snb-proc .pg-head");
    if (!header || header.querySelector(".mo-return")) return;
    const back = returnButton();
    header.prepend(back);
    back.addEventListener("click", returnToCutaway);
  }

  site.addEventListener("click", event => {
    const target = event.target.closest("[data-mo-node]");
    if (!target) {
      if (event.target.closest("#sitBack")) { expanded = false; selected = ""; destination = ""; }
      return;
    }
    originTab = SITES.current()?.tab || "contract";
    selected = target.dataset.moNode;
    destination = selected;
    expanded = false;
    if (selected === "equipment") { showOffers(); return; }
    site.querySelector('[data-tab="pto"]').click();
  });

  // Site and supply renders each replace their host's top-level child.
  new MutationObserver(renderCutaway).observe(site, {childList: true});
  new MutationObserver(offerReturn).observe(supply, {childList: true});
  new MutationObserver(drawingReturn).observe(drawings, {childList: true});
  new MutationObserver(() => {
    if (section() === "drw" && destination === "drawing-example") return;
    drawings.querySelector(".mo-return")?.remove();
    if (section() !== "snb" && section() !== "sit") destination = "";
  }).observe(document.documentElement, {attributes: true, attributeFilter: ["data-sec"]});
  renderCutaway();
})();
