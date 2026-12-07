"use strict";

const hero = document.querySelector(".hero");
const frame = hero.querySelector(".frame");
const stage = hero.querySelector(".stage");
const canvas = hero.querySelector(".model");
const photograph = hero.querySelector(".model-reference");
const platform = hero.querySelector(".platform");
const still = hero.querySelector(".product-still");
const rotateTarget = hero.querySelector(".rotate-target");
const rotationToggle = hero.querySelector(".rotation-toggle");
const angleButtons = Array.from(hero.querySelectorAll(".angle"));
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(min-width: 881px) and (hover: hover) and (pointer: fine)");
const tau = Math.PI * 2;
const rotationPeriod = 14500;
const viewHold = 3200;
const wrap = (angle) => ((angle + Math.PI) % tau + tau) % tau - Math.PI;

let model = null;
let angle = 0;
let pitch = Podium.pitch;
let targetAngle = 0;
let targetPitch = pitch;
let velocity = 0;
let autoplay = !motion.matches;
let resumeAt = 0;
let drag = null;
let request = 0;
let previous = 0;
let selected = -1;
let dirty = true;

async function beginModel() {
  try {
    await photograph.decode();
    model = Podium.create(canvas, {reference: photograph});
  } catch (error) {
    console.warn("Не удалось запустить 3D-просмотр.", error);
  }
  stage.classList.toggle("has-model", !!model);
  syncRotationControl();
  resize();
}
function syncRotationControl() {
  rotationToggle.hidden = !model;
  rotationToggle.textContent = autoplay ? "Пауза" : "Вращать";
  rotationToggle.setAttribute("aria-label", autoplay ? "Приостановить автовращение" : "Возобновить автовращение");
}
function resize() {
  if (model) {
    const bounds = stage.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 1.65);
    canvas.width = Math.max(1, Math.round(bounds.width * scale));
    canvas.height = Math.max(1, Math.round(bounds.height * scale));
  }
  dirty = true;
  queue();
}
function closestView(value) {
  return Podium.angles.reduce((best, candidate, index) =>
    Math.abs(wrap(value - candidate)) < Math.abs(wrap(value - Podium.angles[best])) ? index : best, 0);
}
function display(value) {
  if (model) model.draw(value, pitch);
  stage.style.setProperty("--dial", (value * 180 / Math.PI) + "deg");
  platform.style.setProperty("--dial", stage.style.getPropertyValue("--dial"));
  const index = closestView(value);
  if (selected === index) return;
  selected = index;
  for (const [i, button] of angleButtons.entries()) {
    button.setAttribute("aria-pressed", String(i === index));
  }
  if (!model) still.src = angleButtons[index].querySelector("img").getAttribute("src");
}

function queue() {
  if (!request) request = requestAnimationFrame(animate);
}
function animate(now) {
  request = 0;
  const elapsed = previous ? now - previous : 1000 / 60;
  const frames = elapsed / (1000 / 60);
  const dt = Math.min(frames, 2.5);
  previous = now;
  const active = model && autoplay && !document.hidden;
  const blend = motion.matches || !model ? 1 : 1 - Math.pow(.819, Math.min(frames, 10));
  if (velocity) {
    targetAngle += velocity * dt;
    velocity *= Math.pow(.879, dt);
    if (Math.abs(velocity) < .001 || motion.matches) velocity = 0;
  } else if (active && !drag && now >= resumeAt) {
    targetAngle += tau * Math.min(elapsed, 650) / rotationPeriod;
    targetPitch = Podium.pitch;
  }
  const moving = Math.abs(targetAngle - angle) > .0005 || Math.abs(targetPitch - pitch) > .0005;
  angle += (targetAngle - angle) * blend;
  pitch += (targetPitch - pitch) * blend;
  if (moving || dirty) display(angle);
  dirty = false;
  const floating = updateCards(dt);
  if (moving || velocity || active || floating) queue();
}

function goTo(index) {
  resumeAt = performance.now() + viewHold;
  velocity = 0;
  targetAngle = angle + wrap(Podium.angles[index] - angle);
  targetPitch = Podium.pitch;
  queue();
}

for (const [index, button] of angleButtons.entries()) {
  button.addEventListener("click", () => goTo(index));
}

rotateTarget.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || drag) return;
  velocity = 0;
  targetAngle = angle;
  targetPitch = pitch;
  drag = {id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, speed: 0};
  rotateTarget.setPointerCapture(event.pointerId);
  if (event.pointerType === "mouse") rotateTarget.focus({preventScroll: true});
  queue();
});
rotateTarget.addEventListener("pointermove", (event) => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  const sensitivity = event.pointerType === "touch" ? .012 : .009;
  targetAngle += dx * sensitivity;
  targetPitch = Math.max(-.55, Math.min(.61, targetPitch + dy * .006));
  drag.speed = dx * sensitivity / Math.max(1, (event.timeStamp - drag.time) / 16);
  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.time = event.timeStamp;
  queue();
});
function releaseDrag(event) {
  if (drag?.id !== event.pointerId) return;
  if (event.type === "pointerup" && model && !motion.matches && event.timeStamp - drag.time < 75) {
    velocity = Math.max(-.14, Math.min(.14, drag.speed)) * .42;
  }
  drag = null;
  resumeAt = performance.now() + viewHold;
  queue();
}
for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
  rotateTarget.addEventListener(event, releaseDrag);
}

rotateTarget.addEventListener("keydown", (event) => {
  if (event.key === "Home") {
    event.preventDefault();
    goTo(0);
    return;
  }
  const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  if (!direction) return;
  event.preventDefault();
  resumeAt = performance.now() + viewHold;
  velocity = 0;
  if (model) {
    targetAngle += direction * .22;
    queue();
  } else {
    goTo((closestView(targetAngle) + direction + Podium.angles.length) % Podium.angles.length);
  }
});
rotateTarget.addEventListener("wheel", (event) => {
  if (!model || event.ctrlKey || event.metaKey || event.altKey || !finePointer.matches) return;
  const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  if (!horizontal && document.activeElement !== rotateTarget) return;
  event.preventDefault();
  resumeAt = performance.now() + viewHold;
  velocity = 0;
  const distance = horizontal ? event.deltaX : event.deltaY;
  const units = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
  targetAngle += Math.max(-1, Math.min(1, distance * units * .006));
  queue();
}, {passive: false});

const cards = Array.from(frame.querySelectorAll("[data-float]"), (element) => ({
  element, factor: Number(element.dataset.float), x: 0, y: 0,
  offsetX: 0, offsetY: 0, held: null,
}));
let mouseX = 0;
let mouseY = 0;
const cardsMove = () => !motion.matches && finePointer.matches;

function updateCards(dt) {
  let changing = false;
  for (const card of cards) {
    const allowed = cardsMove();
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
  return changing;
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
motion.addEventListener("change", () => {
  autoplay = !motion.matches;
  velocity = 0;
  syncRotationControl();
  queue();
});
rotationToggle.addEventListener("click", () => {
  autoplay = !autoplay;
  previous = 0;
  resumeAt = 0;
  velocity = 0;
  if (!autoplay) {
    targetAngle = angle;
    targetPitch = pitch;
  }
  syncRotationControl();
  queue();
});
document.addEventListener("visibilitychange", () => {
  previous = 0;
  queue();
});
finePointer.addEventListener("change", queue);
canvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  model = null;
  stage.classList.remove("has-model");
  syncRotationControl();
  selected = -1;
  display(angle);
});
canvas.addEventListener("webglcontextrestored", beginModel);
const orderDialog = document.querySelector(".order-dialog");
document.querySelector(".order .buy").addEventListener("click", () => orderDialog.showModal());
document.querySelector('.mast a[href="#view"]').addEventListener("click", () => rotateTarget.focus({preventScroll: true}));
document.querySelector(".mast-order").addEventListener("click", () => document.querySelector(".order .buy").focus({preventScroll: true}));

beginModel();
new ResizeObserver(resize).observe(stage);
