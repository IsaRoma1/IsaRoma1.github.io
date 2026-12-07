"use strict";

const frame = document.querySelector(".frame");
const tabs = Array.from(document.querySelectorAll(".gallery-tab"));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
const enlarge = document.querySelector(".photo-enlarge");
const photoDialog = document.querySelector(".photo-dialog");
const largePhoto = photoDialog.querySelector("img");
let active = 0;

function showPhoto(index) {
  active = index;
  for (const [i, tab] of tabs.entries()) {
    const current = i === active;
    tab.setAttribute("aria-selected", String(current));
    tab.tabIndex = current ? 0 : -1;
    panels[i].hidden = !current;
  }
}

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

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(min-width: 881px) and (hover: hover) and (pointer: fine)");
const cards = Array.from(frame.querySelectorAll("[data-float]"), (element) => ({
  element, factor: Number(element.dataset.float), x: 0, y: 0,
  offsetX: 0, offsetY: 0, held: null,
}));
let mouseX = 0;
let mouseY = 0;
let frameRequest = 0;
let previous = 0;
const cardsMove = () => !motion.matches && finePointer.matches;

function queue() {
  if (!frameRequest) frameRequest = requestAnimationFrame(animateCards);
}
function animateCards(now) {
  frameRequest = 0;
  const dt = previous ? Math.min((now - previous) / (1000 / 60), 2.5) : 1;
  previous = now;
  const allowed = cardsMove();
  let changing = false;
  for (const card of cards) {
    const x = allowed ? mouseX * card.factor * 10 + card.offsetX : 0;
    const y = allowed ? mouseY * card.factor * 6 + card.offsetY : 0;
    if (Math.abs(x - card.x) < .03 && Math.abs(y - card.y) < .03 &&
        (card.held || Math.abs(card.offsetX) + Math.abs(card.offsetY) < .03)) continue;
    const ease = allowed ? 1 - Math.pow(card.held ? .21 : .83, dt) : 1;
    card.x += (x - card.x) * ease;
    card.y += (y - card.y) * ease;
    if (!card.held) {
      card.offsetX *= Math.pow(.75, dt);
      card.offsetY *= Math.pow(.75, dt);
    }
    card.element.style.setProperty("--x", card.x + "px");
    card.element.style.setProperty("--y", card.y + "px");
    card.element.style.setProperty("--ry", (allowed ? mouseX * card.factor * 2.2 : 0) + "deg");
    changing = true;
  }
  if (changing) queue();
}

for (const card of cards) {
  card.element.addEventListener("pointerdown", (event) => {
    if (!cardsMove() || event.pointerType !== "mouse" || event.button !== 0 ||
        event.target.closest("button, a")) return;
    card.held = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  card.element.addEventListener("pointermove", (event) => {
    if (card.held?.id !== event.pointerId) return;
    const dx = event.clientX - card.held.x;
    const dy = event.clientY - card.held.y;
    if (!card.element.hasPointerCapture(event.pointerId) && Math.hypot(dx, dy) < 6) return;
    card.element.setPointerCapture(event.pointerId);
    getSelection()?.removeAllRanges();
    card.offsetX = Math.max(-100, Math.min(100, dx));
    card.offsetY = Math.max(-70, Math.min(70, dy));
    queue();
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture", "pointerleave"]) {
    card.element.addEventListener(event, (pointerEvent) => {
      if (card.held?.id === pointerEvent.pointerId) card.held = null;
    });
  }
}
frame.addEventListener("pointermove", (event) => {
  if (!cardsMove() || event.pointerType !== "mouse") return;
  mouseX = 2 * event.clientX / innerWidth - 1;
  mouseY = 2 * event.clientY / innerHeight - 1;
  queue();
});
frame.addEventListener("pointerleave", () => {
  mouseX = 0;
  mouseY = 0;
  queue();
});
motion.addEventListener("change", queue);
finePointer.addEventListener("change", queue);

const orderDialog = document.querySelector(".order-dialog");
document.querySelector(".order .buy").addEventListener("click", () => orderDialog.showModal());
document.querySelector('.mast a[href="#view"]').addEventListener("click", () => tabs[active].focus({preventScroll: true}));
document.querySelector(".mast-order").addEventListener("click", () => document.querySelector(".order .buy").focus({preventScroll: true}));
