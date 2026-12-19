"use strict";

const tabs = Array.from(document.querySelectorAll(".gallery-tab"));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
const enlarge = document.querySelector(".photo-enlarge");
const photoDialog = document.querySelector(".photo-dialog");
const largePhoto = photoDialog.querySelector("img");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

const kit = document.getElementById("photo-kit");
const kitSet = kit.querySelector(".kit-set");
const kitPhoto = kitSet.querySelector(".kit-photo");
const kitTurn = kit.querySelector(".kit-turn");
const kitPlayback = kit.querySelector(".kit-playback");
const kitLimit = Number(kitTurn.getAttribute("aria-valuemax"));
const kitPeriod = 14000;
let kitAngle = 0;
let kitPhase = 0;
let kitFrame = 0;
let kitTime = 0;
let kitPlaying = true;
let kitVisible = true;
let kitDrag = null;
let active = 0;

function showPhoto(index) {
  active = index;
  for (const [i, tab] of tabs.entries()) {
    const current = i === active;
    tab.setAttribute("aria-selected", String(current));
    tab.tabIndex = current ? 0 : -1;
    panels[i].hidden = !current;
  }
  enlarge.hidden = !index;
  syncKitMotion();
}

function showKitAngle(angle) {
  kitAngle = Math.max(-kitLimit, Math.min(kitLimit, angle));
  kitSet.style.transform = "perspective(max(3000px, 630cqw)) rotateY(" + kitAngle.toFixed(2) + "deg)";
  const value = String(Math.round(kitAngle));
  if (kitTurn.getAttribute("aria-valuenow") !== value) kitTurn.setAttribute("aria-valuenow", value);
}

function setManualKitAngle(angle) {
  showKitAngle(angle);
  const phase = Math.asin(kitAngle / kitLimit);
  kitPhase = Math.cos(kitPhase) < 0 ? Math.PI - phase : phase;
}

function rotateKit(now) {
  const cycle = Math.PI * 2;
  if (kitTime) kitPhase = (kitPhase + cycle * Math.min(now - kitTime, 50) / kitPeriod) % cycle;
  kitTime = now;
  showKitAngle(kitLimit * Math.sin(kitPhase));
  kitFrame = requestAnimationFrame(rotateKit);
}

function syncKitMotion() {
  if (kitPlaying && kitVisible && kitPhoto.complete && kitPhoto.naturalWidth &&
      !kit.hidden && !document.hidden && !motion.matches && !document.querySelector("dialog[open]")) {
    if (!kitFrame) kitFrame = requestAnimationFrame(rotateKit);
  } else {
    cancelAnimationFrame(kitFrame);
    kitFrame = 0;
    kitTime = 0;
  }
}

function setKitPlayback(playing) {
  kitPlaying = playing;
  const label = playing ? "Приостановить вращение" : "Продолжить вращение";
  kitPlayback.setAttribute("aria-label", label);
  kitPlayback.title = label;
  kitPlayback.toggleAttribute("data-paused", !playing);
  syncKitMotion();
}

kitTurn.hidden = false;
kitPlayback.hidden = motion.matches;
kitPlayback.addEventListener("click", () => setKitPlayback(!kitPlaying));
kitPhoto.addEventListener("load", syncKitMotion);
motion.addEventListener("change", () => {
  kitPlayback.hidden = motion.matches;
  if (motion.matches) setManualKitAngle(0);
  syncKitMotion();
});
document.addEventListener("visibilitychange", syncKitMotion);
for (const modal of document.querySelectorAll("dialog")) {
  modal.addEventListener("toggle", syncKitMotion);
}
new IntersectionObserver(([entry]) => {
  kitVisible = entry.isIntersecting;
  syncKitMotion();
}).observe(kit);

kitTurn.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  kitDrag = {id: event.pointerId, x: event.clientX, y: event.clientY, width: kitTurn.clientWidth, angle: kitAngle, started: false};
});
kitTurn.addEventListener("pointermove", (event) => {
  if (kitDrag?.id !== event.pointerId) return;
  const dx = event.clientX - kitDrag.x;
  if (!kitDrag.started) {
    if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - kitDrag.y)) return;
    kitTurn.setPointerCapture(event.pointerId);
    kitDrag.started = true;
    setKitPlayback(false);
  }
  setManualKitAngle(kitDrag.angle + (dx / kitDrag.width) * kitLimit * 4);
});
kitTurn.addEventListener("pointerup", (event) => {
  if (kitDrag?.id !== event.pointerId || kitDrag.started ||
      Math.hypot(event.clientX - kitDrag.x, event.clientY - kitDrag.y) > 5) return;
  setKitPlayback(false);
  const position = (event.clientX - kitTurn.getBoundingClientRect().left) / kitDrag.width;
  setManualKitAngle(Math.round((position * 2 - 1) * kitLimit));
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture", "pointerleave"]) {
  kitTurn.addEventListener(name, (event) => {
    if (kitDrag?.id === event.pointerId && !kitTurn.hasPointerCapture(event.pointerId)) kitDrag = null;
  });
}
kitTurn.addEventListener("focus", () => {
  if (kitTurn.matches(":focus-visible")) setKitPlayback(false);
});
kitTurn.addEventListener("keydown", (event) => {
  const angles = {ArrowLeft: kitAngle - 2, ArrowRight: kitAngle + 2, Home: -kitLimit, End: kitLimit};
  if (!Object.hasOwn(angles, event.key)) return;
  event.preventDefault();
  setKitPlayback(false);
  setManualKitAngle(angles[event.key]);
});
syncKitMotion();

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => showPhoto(index));
  tab.addEventListener("keydown", (event) => {
    const choices = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(choices, event.key)) return;
    event.preventDefault();
    const next = choices[event.key];
    showPhoto(next);
    tabs[next].focus();
  });
}

enlarge.addEventListener("click", () => {
  const img = panels[active].querySelector("img");
  largePhoto.src = img.currentSrc || img.src;
  largePhoto.alt = img.alt;
  photoDialog.showModal();
});
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

const orderDialog = document.querySelector(".order-dialog");
document.querySelector(".order .buy").addEventListener("click", (event) => {
  if (typeof orderDialog.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  orderDialog.showModal();
});
document.querySelector('.mast a[href="#view"]').addEventListener("click", () => tabs[active].focus({preventScroll: true}));
document.querySelector(".mast-order").addEventListener("click", () => document.querySelector(".order .buy").focus({preventScroll: true}));
