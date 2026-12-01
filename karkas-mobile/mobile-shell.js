/* The mobile shell uses the platform's own section router, launcher and reset action. */
(() => {
  "use strict";
  const top = document.querySelector(".main > .top");
  const title = document.getElementById("secTitle");
  const menu = document.getElementById("ktMenu");
  const panel = document.getElementById("kvDialog");
  const reset = document.getElementById("ktReset");
  const launcher = document.getElementById("kvLauncher");
  if (!top || !title || !menu || !panel || !reset || !launcher) return;
  launcher.setAttribute("aria-label", "Описание платформы");

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "md-menu-trigger";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", menu.id);
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>Разделы';
  top.prepend(reset);
  top.append(trigger);
  title.tabIndex = -1;

  const icons = new Map(
    Array.from(document.querySelectorAll(".side a[data-s]"), a => [a.dataset.s, a.querySelector("svg")])
  );
  const list = menu.querySelector(".kt-menu-list");
  const mapButton = panel.querySelector("[data-kv=map]");
  const closeDescription = panel.querySelector("[data-kv=close]");
  let openedFromHeader = false;
  let selected = false;

  // The native section list respects access and supplies the agreed order of all 17 sections.
  trigger.addEventListener("click", () => {
    openedFromHeader = true;
    selected = false;
    mapButton.click();
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("[data-section]")) selected = true;
    if (event.target !== menu) return;
    const bounds = menu.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) menu.close();
  });
  function syncMenu() {
    trigger.setAttribute("aria-expanded", String(menu.open));
    if (!menu.open) return;
    for (const button of list.querySelectorAll("[data-section]")) {
      const source = icons.get(button.dataset.section);
      if (!source || button.querySelector("svg")) continue;
      const icon = source.cloneNode(true);
      icon.setAttribute("aria-hidden", "true");
      button.prepend(icon);
    }
    // Keep the selected section reachable when returning to the lower half of the list.
    const active = list.querySelector('[aria-current="step"]');
    if (active) active.scrollIntoView({block: "nearest"});
  }
  new MutationObserver(syncMenu).observe(menu, {attributes: true, attributeFilter: ["open"]});
  menu.addEventListener("close", () => {
    trigger.setAttribute("aria-expanded", "false");
    if (openedFromHeader) {
      (selected ? title : trigger).focus({preventScroll: true});
      openedFromHeader = false;
    }
  });

  // The desktop guide starts expanded. Leave the first mobile screen available for work.
  function startCollapsed() {
    if (!panel.open) return;
    observer.disconnect();
    closeDescription.click();
    document.body.classList.add("md-guide-ready");
    if (document.activeElement === launcher) launcher.blur();
  }
  const observer = new MutationObserver(startCollapsed);
  observer.observe(panel, {attributes: true, attributeFilter: ["open"]});
  startCollapsed();
  if (!panel.open && !launcher.hidden) {
    observer.disconnect();
    document.body.classList.add("md-guide-ready");
  }
  // An explicitly opened guide/map can start before the default edition has initialized.
  launcher.addEventListener("click", () => {
    observer.disconnect();
    document.body.classList.add("md-guide-ready");
  }, {once: true, capture: true});
})();
