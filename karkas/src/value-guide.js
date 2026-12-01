/* Editable monthly time savings for a company of thirty, with a launcher shared by all sections. */
window.KarkasValueView = (() => {
  "use strict";
  const host = document.getElementById("kvFloat");
  const dialog = document.getElementById("kvDialog");
  const launcher = document.getElementById("kvLauncher");
  const inside = selector => dialog.querySelector(selector);
  const fields = [...dialog.querySelectorAll("[data-param]")];
  const details = inside(".kv-model");
  const fmt = new Intl.NumberFormat("ru-RU", {maximumFractionDigits:2});
  const money = new Intl.NumberFormat("ru-RU", {maximumFractionDigits:0});
  const storageKey = "company-value-v2";
  let values = {sections:{}, rate:1200};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.sections && typeof saved.sections === "object" && Number.isFinite(saved.rate) && saved.rate >= 0) values = saved;
  } catch (_) {}
  let shown = "";
  const topLayer = typeof host.showPopover === "function";
  if (topLayer) host.setAttribute("popover", "manual");
  function mount(parent) {
    if (host.parentElement !== parent) parent.appendChild(host);
    if (host.hidden) host.hidden = false;
    if (topLayer && !host.matches(":popover-open")) host.showPopover();
  }
  function toggleLauncher(show) {
    if (launcher.hidden === show) launcher.hidden = !show;
    launcher.setAttribute("aria-expanded", String(!show && dialog.open));
  }
  function calculate() {
    const [people, monthly, minutes, rate] = fields.map(f => f.value.trim() ? Number(f.value) : NaN);
    const hours = people * monthly * minutes / 60;
    const cost = hours * rate;
    const valid = [people, monthly, minutes, rate, hours, cost].every(n => Number.isFinite(n) && n >= 0)
      && Number.isInteger(people) && people >= 1 && people <= 30 && Number.isInteger(monthly);
    if (!valid) {
      inside(".kv-assumptions").textContent = "";
      inside("summary").textContent = "Уточнить исходные данные";
      inside(".kv-formula").textContent = "Укажите от 1 до 30 участников и целое число операций. Время и ставка могут быть равны нулю.";
      return null;
    }
    inside(".kv-assumptions").textContent = fmt.format(people) + " чел. × " + fmt.format(monthly) + " операций × "
      + fmt.format(minutes) + " мин · " + money.format(rate) + " ₽/ч";
    inside("summary").textContent = "≈ " + money.format(cost) + " ₽ в месяц · " + fmt.format(hours) + " ч";
    inside(".kv-formula").textContent = fmt.format(people * monthly) + " операций в месяц × " + fmt.format(minutes)
      + " мин = " + fmt.format(hours) + " ч. При ставке " + fmt.format(rate)
      + " ₽/ч это " + money.format(cost) + " ₽ рабочего времени.";
    return {people, monthly, minutes, rate};
  }
  details.addEventListener("input", () => {
    const result = calculate();
    if (!result || !shown) return;
    const {rate, ...section} = result;
    values.sections[shown] = section;
    values.rate = rate;
    try { localStorage.setItem(storageKey, JSON.stringify(values)); } catch (_) {}
  });
  function show(id, route, nextName, parent) {
    const page = window.KarkasValue[id], model = window.KarkasValueModels[id];
    if (!page || !model) { collapse(parent); return; }
    mount(parent);
    if (shown !== id) {
      shown = id;
      dialog.dataset.section = id;
      inside(".kv-kicker").textContent = "Описание платформы · " + (route.indexOf(id) + 1) + " из " + route.length;
      inside(".kv-title").textContent = page.title;
      inside(".kv-description").textContent = page.description;
      const bullets = page.benefits.map(b => {
        const item = document.createElement("li"), lead = document.createElement("strong"), copy = document.createElement("span");
        lead.textContent = b.lead; copy.textContent = b.text; item.append(lead, copy); return item;
      });
      inside(".kv-benefits").replaceChildren(...bullets);
      details.open = false;
      inside(".kv-operation").textContent = model.operation + ".";
      const params = {...model, ...values.sections[id], rate:values.rate};
      fields.forEach(f => { f.value = String(params[f.dataset.param]); });
      calculate();
      inside("[data-kv=next]").textContent = nextName ? "Далее · " + nextName : "С начала";
      inside(".kv-body").scrollTop = 0;
    }
    if (!dialog.open) {
      const prior = document.activeElement;
      dialog.show();
      if (prior?.isConnected && prior !== document.body && prior !== launcher && !dialog.contains(prior)) prior.focus({preventScroll:true});
    }
    toggleLauncher(false);
  }
  function collapse(parent) {
    if (dialog.open) dialog.close();
    mount(parent);
    toggleLauncher(true);
  }
  function notice(message) {
    const status = inside(".kv-notice");
    if (status.textContent !== message) status.textContent = message;
    if (status.hidden !== !message) status.hidden = !message;
  }
  function hide() {
    if (dialog.open) dialog.close();
    if (topLayer && host.matches(":popover-open")) host.hidePopover();
    if (!host.hidden) host.hidden = true;
    if (host.parentElement !== document.body) document.body.appendChild(host);
  }
  // Application dialogs delegate their own actions to their descendants.
  for (const type of ["click", "input", "change"]) host.addEventListener(type, event => event.stopPropagation());
  return {show, collapse, hide, notice, owns: node => host.contains(node)};
})();
