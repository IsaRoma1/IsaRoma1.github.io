/* The figures from the demo and the visitor's workload model are presented separately. */
window.KarkasValueView = (() => {
  "use strict";
  const dialog = document.getElementById("kvDialog");
  const inside = selector => dialog.querySelector(selector);
  const details = inside(".kv-model");
  const fields = [...dialog.querySelectorAll("[data-param]")];
  const fmt = new Intl.NumberFormat("ru-RU", {maximumFractionDigits: 2});
  const whole = new Intl.NumberFormat("ru-RU", {maximumFractionDigits: 0});
  const key = "value-workload-v1";
  let values = {sections: {}, rate: 1200};
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved.sections === "object" && saved.sections && Number.isFinite(saved.rate)) values = saved;
  } catch (_) { /* The examples work without browser storage. */ }
  let shown = "";
  function setExpanded(open) {
    document.querySelector("[data-value-home]")?.setAttribute("aria-expanded", String(open));
  }
  function calculate(customized) {
    const [v,m,r] = fields.map(f => f.value.trim() === "" ? NaN : Number(f.value));
    const hours = v * m / 60;
    const cost = hours * r;
    const valid = Number.isInteger(v) && [v,m,r,hours,cost].every(n => Number.isFinite(n) && n >= 0);
    inside("summary").textContent = valid
      ? (customized ? "Ваш расчёт · " : "Пример расчёта · ") + fmt.format(hours) + " ч / " + whole.format(cost) + " ₽ в месяц"
      : "Рассчитать эффект для моей команды";
    inside(".kv-formula").textContent = valid
      ? fmt.format(v) + " × " + fmt.format(m) + " мин = " + fmt.format(hours) + " ч в месяц. Стоимость этого времени при ставке " + fmt.format(r) + " ₽/ч — " + whole.format(cost) + " ₽."
      : "Введите число случаев целиком и неотрицательные значения времени и ставки.";
    return valid ? {volume:v, minutes:m, rate:r} : null;
  }
  details.addEventListener("input", () => {
    const result = calculate(true);
    if (!result || !shown) return;
    values.sections[shown] = {volume:result.volume, minutes:result.minutes};
    values.rate = result.rate;
    try { localStorage.setItem(key, JSON.stringify(values)); } catch (_) {}
  });
  function show(id, name, nextName) {
    const page = window.KarkasValue[id], model = window.KarkasValueModels[id];
    if (!page || !model) return;
    if (shown !== id) {
      shown = id;
      dialog.dataset.section = id;
      inside(".kv-kicker").textContent = name + " · Выгоды";
      inside(".kv-title").textContent = page.title;
      inside(".kv-description").textContent = page.description;
      const bullets = page.benefits.map(b => {
        const item = document.createElement("li"), lead = document.createElement("strong"), copy = document.createElement("span");
        lead.textContent = b.lead; copy.textContent = b.text;
        item.append(lead, copy); return item;
      });
      inside(".kv-benefits").replaceChildren(...bullets);
      inside(".kv-proof").textContent = page.proof;
      details.open = false;
      inside(".kv-operation").textContent = "Что считаем — " + model.operation + ".";
      const params = {...model, ...values.sections[id], rate:values.rate};
      fields.forEach(f => { f.value = String(params[f.dataset.param]); });
      calculate(!!values.sections[id] || values.rate !== 1200);
      inside("[data-kv=next]").textContent = nextName ? "Далее · " + nextName : "К списку разделов";
      dialog.scrollTop = 0;
    }
    if (!dialog.open) {
      const prior = document.activeElement;
      dialog.show();
      if (prior?.isConnected && prior !== document.body && !dialog.contains(prior)) prior.focus({preventScroll:true});
    }
    setExpanded(true);
  }
  function hide() {
    if (dialog.open) dialog.close();
    setExpanded(false);
  }
  return {show, hide};
})();
