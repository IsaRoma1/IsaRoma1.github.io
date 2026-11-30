/* One non-modal guide follows the actual controls and their asynchronous results. */
(() => {
  "use strict";
  const data = window.KarkasTourSections;
  const groups = [
    ["Работа команды", ["msg", "tsk", "emp"]],
    ["От тендера до бюджета", ["tnd", "drw", "tkp", "sit", "req", "snb", "fin"]],
    ["Документы и справочники", ["fil", "let", "ref"]],
    ["Управление", ["lrn", "iss", "wg", "tv", "me", "usr"]]
  ];
  const byId = id => document.getElementById(id);
  const layer = byId("ktLayer"), menu = byId("ktMenu");
  const reset = byId("ktReset"), next = layer.querySelector("[data-kt=next]");
  const menuButton = layer.querySelector("[data-kt=menu]");
  const anchors = new Map([...document.querySelectorAll(".side a[data-s]")].map(a => [a.dataset.s,a]));
  // Badge counts are dynamic, so take just the text nodes for the section names.
  const names = new Map([...anchors].map(([id,a]) => [id,[...a.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim()]));
  const entry = new URLSearchParams(window.KARKAS_DEMO?.entrySearch ?? location.search);
  const panel = byId("kvDialog"), valueView = window.KarkasValueView;
  let valueEdition = entry.get("tour") === "value";
  const valueOrder = ["snb","drw","tkp","tnd","fin","sit","req","msg","tsk","let","fil","ref","emp","wg","lrn","iss","tv","me","usr"];
  const valueRoute = () => valueOrder.filter(id => allowed(id) && window.KarkasValue[id]);
  const nextValue = id => {
    const ids = valueRoute();
    return ids[ids.indexOf(id) + 1];
  };
  const storeKey = "bubble-guide-visited-v1";
  const route = () => groups.flatMap(g => g[1]).filter(allowed);
  const allowed = id => data[id] && anchors.has(id) && !anchors.get(id).hidden && !anchors.get(id).hasAttribute("data-off");
  const current = () => document.documentElement.dataset.sec || entry.get("s") || "emp";
  const step = () => data[state.id]?.steps[state.index];
  const visible = el => !!el && !el.closest("[hidden],dialog:not([open])") && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  let state = {kind: "boot"}, parentState, anchor, observedSection = current();
  let frame = 0, timer = 0, reveal = false;
  let lastTitle = "", lastText = "", initialized = false;
  function remember() { try { localStorage.setItem(storeKey, "1"); } catch (_) {} }
  function seen() { try { return !!localStorage.getItem(storeKey); } catch (_) { return false; } }
  function activeDialog() {
    return [...document.querySelectorAll("dialog[open], [role=dialog]")].filter(el => el !== menu && el !== panel && visible(el)).pop();
  }
  function edition(enabled) {
    valueEdition = enabled;
    const url = new URL(location.href);
    if (enabled) {
      url.searchParams.set("tour", "value");
      url.searchParams.set("s", current());
    } else url.searchParams.delete("tour");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }
  function cardClose(modal) {
    return modal?.querySelector("#tskClose, .mc-x[data-close], .mc-head [data-close], .iss-x[data-x], #spClose, #cntNo, .rg-form [data-no]");
  }
  function hasDraft(modal) {
    return [...modal.querySelectorAll("input:not([type=hidden]),textarea,select,[contenteditable=true]")].some(el => {
      if (el.isContentEditable) return !!el.textContent.trim();
      if (el.matches("select")) {
        const options = [...el.options], defaults = options.some(o => o.defaultSelected);
        return options.some((o, i) => o.selected !== (defaults ? o.defaultSelected : i === 0 && !el.multiple));
      }
      if (el.matches("input[type=checkbox],input[type=radio]")) return el.checked !== el.defaultChecked;
      return (el.value || "") !== (el.defaultValue || "");
    });
  }
  function find(selector, modal) {
    if (!selector) return null;
    return [...document.querySelectorAll(selector)].find(el => (!modal || modal.contains(el)) && visible(el)) || null;
  }
  function elementFor(s, modal) {
    return s && (find(s.selector, modal) || find(s.fallback, modal));
  }
  function change(value) {
    clearTimeout(timer); timer = 0;
    state = value; reveal = true;
    render();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; render(); });
  }
  function retryAfter(ms) {
    if (!timer) timer = setTimeout(() => { timer = 0; schedule(); }, ms);
  }
  function bindAnchor(el) {
    if (el === anchor) return;
    if (anchor) {
      const ids = (anchor.getAttribute("aria-describedby") || "").split(/\s+/).filter(s => s && s !== "ktCopy");
      if (ids.length) anchor.setAttribute("aria-describedby", ids.join(" "));
      else anchor.removeAttribute("aria-describedby");
    }
    anchor = el;
    if (el) {
      const before = el.getAttribute("aria-describedby") || "";
      el.setAttribute("aria-describedby", (before + " ktCopy").trim());
    }
  }
  function hide() {
    layer.hidden = true; bindAnchor(null);
    if (layer.parentElement !== document.body) document.body.appendChild(layer);
  }
  function show(el, progress, title, text, cta, disabled = false) {
    const host = el?.closest("dialog[open]") || document.body;
    if (layer.parentElement !== host) host.appendChild(layer);
    bindAnchor(el);
    layer.hidden = false;
    if (byId("ktProgress").textContent !== progress) byId("ktProgress").textContent = progress;
    if (title !== lastTitle) { byId("ktTitle").textContent = title; lastTitle = title; }
    if (text !== lastText) { byId("ktCopy").textContent = text; lastText = text; }
    if (next.textContent !== cta) next.textContent = cta;
    next.toggleAttribute("data-skip", cta === "Пропустить");
    next.disabled = disabled;
    const secondary = state.kind === "reset" ? "Отмена" : "Разделы";
    if (menuButton.textContent !== secondary) menuButton.textContent = secondary;
    layer.dataset.kind = state.kind;
    window.KarkasSpotlight.place(layer, el, reveal);
    reveal = false;
  }
  function section(id, index = 0) {
    if (!allowed(id)) return;
    if (current() === id) observedSection = id;
    remember();
    change(valueEdition ? {kind:"value", id} : {kind:"step", id, index, since:Date.now()});
  }
  function visit(id) {
    if (menu.open) menu.close();
    const modal = activeDialog();
    const dismiss = cardClose(modal);
    if (dismiss && !hasDraft(modal)) dismiss.click();
    if (activeDialog()) {
      change({kind: "leave", id: current(), dest: id});
      return;
    }
    if (current() !== id) anchors.get(id)?.click();
    if (current() === id) section(id);
  }
  function advance(id, index) {
    if (index + 1 < data[id].steps.length) section(id, index + 1);
    else {
      const ids = route(), dest = ids[ids.indexOf(id) + 1];
      change({kind: "handoff", id, dest});
    }
  }
  function afterAction(id, index, item) {
    if (item.waitFor && !find(item.waitFor)) {
      change({kind: "wait", id, index, until: Date.now() + 12000});
    } else advance(id, index);
  }
  function render() {
    if (initialized && !menu.open && state.kind === "value" && !activeDialog()) {
      hide();
      valueView.show(state.id, names.get(state.id), names.get(nextValue(state.id)));
      return;
    }
    valueView.hide();
    if (!initialized || menu.open || ["off","boot","value","value-off"].includes(state.kind)) { hide(); return; }
    if (state.kind === "intro") {
      const first = allowed("msg") ? "msg" : route()[0];
      if (!first) return;
      show(anchors.get(first), "Демо ИИ41", "Откройте мессенджер", "Узнайте в чате стройки, когда привезут кабель. Начните с подсвеченного раздела.", "Открыть");
      return;
    }
    if (state.kind === "reset") {
      show(reset, "Демо-режим", "Начать демо заново?", "Учебные данные вернутся к исходному виду. Ваши изменения в этой демоверсии будут сброшены.", "Начать заново");
      return;
    }
    const heading = names.get(state.id) || "Гид";
    const modal = activeDialog();
    if (state.kind === "leave") {
      if (!modal) { visit(state.dest); return; }
      const dismiss = cardClose(modal) || modal.querySelector('[aria-label="Закрыть"]');
      show(dismiss || modal.querySelector("h2,h3") || modal, heading, "Закройте карточку", "После закрытия откроется раздел «" + names.get(state.dest) + "».", "Разделы");
      return;
    }
    if (state.kind === "handoff") {
      if (!state.dest) {
        show(find("[data-demo-home]"), "Гид по разделам", "Вы прошли разделы", "Вернитесь к любому примеру для повторного показа.", "Выбрать раздел");
      } else {
        // A finished example stays on screen until the visitor chooses another module.
        const nav = anchors.get(state.dest);
        const target = !modal && visible(nav) ? nav : modal?.querySelector("h2,h3,button") || null;
        show(target, "Следующий раздел", names.get(state.dest), data[state.dest].benefit, "Открыть раздел");
      }
      return;
    }
    if (state.kind === "tab") {
      const original = state.clicked?.isConnected && visible(state.clicked) ? state.clicked : null;
      const active = [...document.querySelectorAll(state.tab.selector)].find(el =>
        visible(el) && el.matches('.on, .active, [aria-pressed=true], [aria-selected=true]'));
      const el = find(state.tab.anchor, modal) || original || active || elementFor(step(), modal);
      show(el, heading, state.tab.title, state.tab.text, "К шагам");
      return;
    }
    if (state.kind === "wait") {
      const item = step();
      if (find(item.waitFor, modal)) { advance(state.id, state.index); return; }
      if (Date.now() >= state.until) {
        show(elementFor(item, modal), heading, "Результат пока не появился", "Повторите действие или перейдите к другим разделам.", "Вернуться к шагу");
      } else {
        const scanning = state.id === "drw";
        const el = scanning ? find("#sec-drw .da-card .da-h") : elementFor(item, modal);
        show(el, heading, scanning ? "Разбираем учебный чертёж" : "Открываем результат", scanning ? "Сейчас появится ведомость материалов с количеством и стоимостью." : "Следующая подсказка появится рядом с результатом.", "Ожидаем…", true);
        retryAfter(180);
      }
      return;
    }
    const item = step();
    if (!item) { hide(); return; }
    let target = elementFor(item, modal);
    if (!target) {
      // Give the module time to render. A section can also reopen in a card or on another tab.
      if (Date.now() - state.since < 700) { hide(); retryAfter(110); return; }
      const steps = data[state.id].steps;
      const later = steps.findIndex((s,i) => i > state.index && elementFor(s, modal));
      if (later !== -1) { section(state.id, later); return; }
      if (modal) {
        show(modal.querySelector("h2,h3,button") || modal, heading, "Вы открыли карточку", "Посмотрите детали. Закройте карточку, чтобы продолжить подсказки в разделе.", "Разделы");
        return;
      }
      // Returning to a list can make an earlier real action available again.
      if (!state.skipped) {
        const earlier = steps.findIndex((s,i) => i < state.index && elementFor(s, null));
        if (earlier !== -1) { section(state.id, earlier); return; }
      }
      change({kind: "handoff", id: state.id, dest: route()[route().indexOf(state.id) + 1]});
      return;
    }
    const count = (state.index + 1) + " / " + data[state.id].steps.length;
    const last = state.index === data[state.id].steps.length - 1;
    const cta = item.advance === "next" ? (last ? "Завершить" : "Далее") : "Пропустить";
    show(target, heading + " · " + count, item.label, item.text, cta);
  }
  function closeGuide() {
    const destination = anchor;
    const viaBubble = layer.contains(document.activeElement);
    if (state.kind === "reset" && parentState) {
      const previous = parentState; parentState = null; change(previous);
    } else { remember(); change({kind: "off"}); }
    if (viaBubble) {
      const focus = destination?.matches("a,button,input,select,textarea,[tabindex]") && visible(destination)
        ? destination : document.querySelector("[data-demo-home]");
      focus?.focus({preventScroll: true});
    }
  }
  function forward() {
    const {kind, id, index} = state;
    if (kind === "intro") { visit(allowed("msg") ? "msg" : route()[0]); return; }
    if (kind === "reset") { window.KARKAS_DEMO.reset(); return; }
    if (kind === "handoff") { if (state.dest) visit(state.dest); else openMenu(); return; }
    if (kind === "leave") { openMenu(); return; }
    if (kind === "wait" || kind === "tab") { section(id, state.tab?.resumeAt ?? index); return; }
    if (kind !== "step") return;
    if (next.textContent === "Разделы") { openMenu(); return; }
    advance(id, index);
    if (state.kind === "step") state.skipped = true;
  }
  function openMenu() {
    const list = menu.querySelector(".kt-menu-list");
    byId("ktMenuTitle").textContent = valueEdition ? "Выгоды по разделам" : "Гид по разделам";
    menu.querySelector("[data-kt=restart]").textContent = valueEdition ? "С начала презентации" : "Пройти с начала";
    list.replaceChildren();
    for (const [title, ids] of groups) {
      const available = ids.filter(allowed);
      if (!available.length) continue;
      const group = document.createElement("section"); group.className = "kt-menu-group";
      const h = document.createElement("h3"); h.textContent = title; group.appendChild(h);
      for (const id of available) {
        const b = document.createElement("button");
        b.type = "button"; b.dataset.section = id; b.textContent = names.get(id);
        if (id === current()) b.setAttribute("aria-current", "step");
        group.appendChild(b);
      }
      list.appendChild(group);
    }
    hide(); valueView.hide();
    if (!menu.open) menu.showModal();
  }
  menu.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.dataset.section) { visit(button.dataset.section); return; }
    menu.close();
    if (button.dataset.kt === "restart" && valueEdition) visit(valueRoute()[0]);
    else if (button.dataset.kt === "restart") change({kind: "intro"});
    else schedule();
  });
  menu.addEventListener("close", schedule);
  function closeValue() {
    change({kind:"value-off", id:current()});
    document.querySelector("[data-value-home]")?.focus({preventScroll:true});
  }
  panel.addEventListener("click", event => {
    const action = event.target.closest("[data-kv]")?.dataset.kv;
    if (action === "close") closeValue();
    else if (action === "map") openMenu();
    else if (action === "next") {
      const dest = nextValue(current());
      if (dest) visit(dest); else openMenu();
    }
  });
  reset.addEventListener("click", () => {
    if (state.kind === "reset") { closeGuide(); return; }
    parentState = state; change({kind:"reset"});
  });
  layer.addEventListener("click", event => {
    const action = event.target.closest("[data-kt]")?.dataset.kt;
    if (!action) return;
    if (action === "close" || (action === "menu" && state.kind === "reset")) closeGuide();
    else if (action === "menu") openMenu();
    else if (action === "next" && !next.disabled) forward();
  });
  function matched(el, selector) { return selector && el.closest(selector); }
  function capture(event) {
    const el = event.target;
    if (!initialized || !el.closest || layer.contains(el) || panel.contains(el) || menu.contains(el) || menu.open) return;
    const nav = el.closest(".side [data-s]");
    if (nav && allowed(nav.dataset.s) && event.type === "click") {
      const id = nav.dataset.s, beforeNavigation = state;
      setTimeout(() => {
        if (current() === id && state === beforeNavigation) section(id);
      }, 0);
      return;
    }
    if (!["step","tab","wait","handoff"].includes(state.kind)) return;
    const snapshot = state, {id} = state, index = state.index ?? 0, steps = data[id].steps;
    const qualifies = s => {
      if (!s || s.advance === "next") return false;
      if (s.advance === "change" ? event.type !== "change" : event.type !== "click") return false;
      return matched(el,s.selector) || matched(el,s.fallback);
    };
    // Someone exploring independently can open a task or conversation ahead of the suggested step.
    const hit = qualifies(steps[index]) ? index : steps.findIndex(qualifies);
    const after = fn => setTimeout(() => { if (state === snapshot && current() === id) fn(); }, 0);
    if (hit !== -1) { after(() => afterAction(id, hit, steps[hit])); return; }
    if (id === "drw" && (event.type === "drop" && el.closest("#drwDrop") || event.type === "change" && el.id === "drwFile")) {
      after(() => afterAction(id, 0, steps[0])); return;
    }
    if (event.type !== "click") return;
    const tab = data[id].tabs?.find(t => matched(el, t.selector));
    if (tab) {
      const clicked = el.closest(tab.selector);
      after(() => change({kind:"tab",id,index,tab,clicked}));
    }
  }
  for (const type of ["click","change","drop"]) document.addEventListener(type, capture, true);
  document.addEventListener("keydown", event => {
    const nav = event.target.closest?.(".side a[data-s]");
    if (nav && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); nav.click(); return; }
    if (event.key === "Escape" && panel.open && !activeDialog() && !menu.open) {
      event.preventDefault(); event.stopPropagation(); closeValue(); return;
    }
    if (event.key === "Escape" && !menu.open && !layer.hidden) {
      event.preventDefault(); event.stopPropagation(); closeGuide();
    }
  }, true);
  document.addEventListener("scroll", schedule, {capture:true,passive:true});
  window.addEventListener("resize", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
  window.visualViewport?.addEventListener("scroll", schedule);
  document.addEventListener("transitionend", schedule);
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(schedule).observe(layer.querySelector(".kt-bubble"));
  // Module renderers replace both rows and drawers. Observe the application, never our own writes.
  new MutationObserver(records => {
    if (records.every(r => layer.contains(r.target) || panel.contains(r.target) || menu.contains(r.target))) return;
    if (!initialized) { initialize(); return; }
    const id = current();
    if (id !== observedSection) {
      observedSection = id;
      if (allowed(id) && !["intro","off","reset"].includes(state.kind)) { section(id); return; }
    }
    if (state.kind !== "off") schedule();
  }).observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:["hidden","open","class","aria-selected"]});
  new MutationObserver(() => {
    const id = current();
    if (!initialized || id === observedSection) return;
    observedSection = id;
    if (allowed(id) && !["off","intro","reset"].includes(state.kind)) section(id);
  }).observe(document.documentElement,{attributes:true,attributeFilter:["data-sec"]});
  function initialize() {
    if (initialized || !allowed("msg")) return;
    initialized = true; observedSection = current();
    for (const a of anchors.values()) { a.setAttribute("role","button"); a.tabIndex = 0; }
    if (valueEdition) {
      if (allowed(current())) section(current()); else visit(valueRoute()[0]);
    }
    else if (entry.get("tour") === "map") { state = {kind:"off"}; openMenu(); }
    else if (entry.get("tour") === "reset") { parentState = {kind:"intro"}; change({kind:"reset"}); }
    else if (entry.get("tour") === "start" || (!entry.has("s") && !seen())) change({kind:"intro"});
    else if (entry.has("s") && allowed(current())) section(current());
    else change({kind:"off"});
  }
  window.KarkasTour = {
    open() {
      if (valueEdition) { edition(false); section(current()); }
      openMenu();
    },
    openValue() {
      edition(true);
      if (allowed(current())) section(current()); else visit(valueRoute()[0]);
    }
  };
  initialize();
})();
