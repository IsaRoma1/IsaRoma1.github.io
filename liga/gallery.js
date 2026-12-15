import { speakers } from './speakers.js?v=6';

const stage = document.querySelector('#stage');
const ring = document.querySelector('#ring');
const rail = document.querySelector('#rail');
const paint = rail.getContext('2d');
const counter = document.querySelector('#counter');
const status = document.querySelector('#gallery-status');
const profile = document.querySelector('#profile');
const profileGrid = profile.querySelector('.profile-grid');
const profilePrint = document.querySelector('#profile-print');
const profileField = document.querySelector('#profile-field');
const profileName = document.querySelector('#profile-name');
const profileCity = document.querySelector('#profile-city');
const profileRole = document.querySelector('#profile-role');
const credentials = document.querySelector('#credentials');
const partnership = document.querySelector('#profile-partnership');
const partnershipList = document.querySelector('#partnership-list');
const profileCounter = document.querySelector('#profile-counter');
const profileStatus = document.querySelector('#profile-status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compactLayout = matchMedia('(max-width: 760px)');

const total = speakers.length;
const pending = speakers.filter(speaker => speaker.pending).length;
document.querySelector('#section-count').textContent = `${total - pending} спикеров${pending ? ` · ${pending} анонса` : ''}`;

function portrait(speaker) {
  const img = document.createElement('img');
  img.alt = '';
  img.draggable = false;
  img.classList.toggle('original-frame', Boolean(speaker.keepOriginalFrame));
  img.src = `assets/${speaker.photo ?? speaker.id}.webp`;
  return img;
}

function placeholder() {
  const label = document.createElement('span');
  label.className = 'placeholder';
  const mark = new Image(48, 86);
  mark.alt = '';
  mark.src = 'assets/league-mark.webp';
  label.append(mark, 'Скоро');
  return label;
}

const cards = speakers.map((speaker, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'print';
  button.tabIndex = -1;
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'profile');
  button.setAttribute('aria-label', speaker.pending
    ? `Открыть анонс ${index + 1} из ${total}`
    : `Открыть профиль — ${speaker.name}, ${speaker.field}`);

  const photo = document.createElement('span');
  photo.className = 'print-photo';
  photo.style.setProperty('--photo-color', speaker.color);
  photo.append(speaker.pending ? placeholder() : portrait(speaker));
  if (index === 0) photo.firstElementChild.fetchPriority = 'high';

  const label = document.createElement('span');
  label.className = 'print-label';
  const name = document.createElement('span');
  name.className = 'print-name';
  name.textContent = speaker.name;
  const field = document.createElement('span');
  field.className = 'print-field';
  field.textContent = speaker.pending ? 'Анонс' : speaker.field;
  label.append(name, field);
  button.append(photo, label);
  button.addEventListener('click', () => openProfile(index, button));
  ring.append(button);
  return button;
});

const tau = Math.PI * 2;
const stepAngle = tau / total;
const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor;
const wrap = value => modulo(value + total / 2, total) - total / 2;
const formatCount = index => `${String(index + 1).padStart(2, '0')} / ${total}`;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothStep = value => value * value * (3 - 2 * value);

let width, height, radius, lens, railY, rise, stepPixels;
let compact = false;
let position = 0;
let goal = 0;
let velocity = 0;
let currentIndex = -1;
let openIndex = 0;
let lastAnnouncement = -1;
let frame = 0;
let previousTime = 0;
let drag = null;
let suppressClick = false;
let wheelTimer = 0;
let flight = null;
let profileDrag = null;
let profileSlide = null;

function railPoint(angle) {
  const depth = 1 - Math.cos(angle);
  const scale = lens / (lens + depth * radius * 1.55);
  return { x: width / 2 + Math.sin(angle) * radius * scale, y: railY - rise * depth * scale, scale };
}

function sizeStage() {
  ({ width, height } = stage.getBoundingClientRect());
  if (!width || !height) return;
  compact = compactLayout.matches;
  railY = clamp(height * .11, 31, 68);
  rise = railY * .92;
  const cardHeight = Math.min(height - railY - 39, width * .86, 459);
  const cardWidth = cardHeight * (compact ? .85 : .77);
  radius = compact ? width * 1.53 : Math.max(width * .65, cardWidth * 2.65);
  lens = width * (compact ? 1.65 : 1.04);
  stepPixels = railPoint(stepAngle).x - width / 2;

  stage.style.setProperty('--card-w', `${cardWidth}px`);
  stage.style.setProperty('--card-h', `${cardHeight}px`);
  if (paint) {
    const dpr = Math.min(devicePixelRatio, 2);
    rail.width = Math.round(width * dpr);
    rail.height = Math.round(height * dpr);
    paint.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawRail();
  }
  drawCards();
}

function drawRail() {
  paint.clearRect(0, 0, width, height);
  const samples = 144;
  const brass = paint.createLinearGradient(0, 0, width, 0);
  brass.addColorStop(0, '#a48158');
  brass.addColorStop(.2, '#c8a479');
  brass.addColorStop(.46, '#ead0a9');
  brass.addColorStop(.58, '#dfc094');
  brass.addColorStop(.82, '#bc9569');
  brass.addColorStop(1, '#a48158');

  function traceRing(offset) {
    paint.beginPath();
    for (let i = 0; i < samples; i += 1) {
      const angle = -Math.PI + tau * i / samples;
      const { x, y } = railPoint(angle);
      if (i === 0) paint.moveTo(x, y + offset);
      else paint.lineTo(x, y + offset);
    }
    paint.closePath();
    paint.stroke();
  }

  paint.lineJoin = 'round';
  paint.strokeStyle = '#071d17a6';
  paint.lineWidth = 6;
  traceRing(1.6);
  paint.strokeStyle = brass;
  paint.lineWidth = 4.5;
  traceRing(0);
  paint.strokeStyle = '#fff6dbcd';
  paint.lineWidth = 1;
  traceRing(-1.1);
}

function updateCurrent(index) {
  if (currentIndex === index) return;
  if (currentIndex >= 0) {
    const previousCard = cards[currentIndex];
    previousCard.removeAttribute('aria-current');
    previousCard.removeAttribute('data-settled');
    previousCard.tabIndex = -1;
    if (document.activeElement === previousCard) cards[index].focus({ preventScroll: true });
  }
  currentIndex = index;
  cards[index].tabIndex = 0;
  cards[index].setAttribute('aria-current', 'true');
  counter.textContent = formatCount(index);
}

function drawCards() {
  if (!width || !height) return;
  const active = modulo(Math.round(position), total);
  cards.forEach((card, index) => {
    const offset = wrap(index - position);
    const angle = offset * stepAngle;
    const facing = Math.cos(angle);
    const visible = facing > -.05;
    if (card.hidden === visible) card.hidden = !visible;
    if (!visible) return;

    const { x, y, scale } = railPoint(angle);
    const sway = clamp(-velocity * 1.4, -11, 11) * Math.max(.22, facing);
    card.style.setProperty('--x', `${(x - width / 2).toFixed(2)}px`);
    card.style.setProperty('--y', `${(y + 17 * scale).toFixed(2)}px`);
    card.style.setProperty('--turn', `${angle * .88}rad`);
    card.style.setProperty('--sway', `${sway}deg`);
    const emphasis = compact ? smoothStep(clamp((1 - Math.abs(offset)) / .78, 0, 1)) : 1;
    card.style.setProperty('--scale', scale * (.87 + .13 * emphasis));
    if (compact) card.style.setProperty('--caption', emphasis);
    card.style.opacity = smoothStep(clamp((facing + .05) / .48, 0, 1));
    card.style.zIndex = Math.round(facing * 1000);
  });
  updateCurrent(active);
}

function announceSelection() {
  if (lastAnnouncement === currentIndex) return;
  if (lastAnnouncement >= 0 && !profile.open) cards[currentIndex].setAttribute('data-settled', '');
  lastAnnouncement = currentIndex;
  status.textContent = `${speakers[currentIndex].name}, ${currentIndex + 1} из ${total}`;
}

function tick(timestamp) {
  frame = 0;
  const dt = previousTime ? clamp((timestamp - previousTime) / 1000, .001, .038) : .016;
  previousTime = timestamp;
  const stiffness = drag?.active ? (compact ? 31 : 25) : (compact ? 10.5 : 12);
  const distance = position - goal;
  const damping = Math.exp(-stiffness * dt);
  const impulse = velocity + distance * stiffness;
  position = goal + (distance + impulse * dt) * damping;
  velocity = (velocity - stiffness * impulse * dt) * damping;
  if (Math.abs(goal - position) < .001 && Math.abs(velocity) < .015) {
    position = goal;
    velocity = 0;
    previousTime = 0;
    drawCards();
    if (!drag?.active && !wheelTimer) announceSelection();
    return;
  }
  drawCards();
  frame = requestAnimationFrame(tick);
}

function animateTo(target) {
  goal = target;
  if (reducedMotion.matches) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    position = goal;
    velocity = 0;
    drawCards();
    if (!drag?.active && !wheelTimer) announceSelection();
    return;
  }
  if (!frame) frame = requestAnimationFrame(tick);
}

function stopWheel() {
  clearTimeout(wheelTimer);
  wheelTimer = 0;
}

function step(offset) {
  stopWheel();
  animateTo(Math.round(goal) + offset);
}

document.querySelector('#previous').addEventListener('click', () => step(-1));
document.querySelector('#next').addEventListener('click', () => step(1));
document.querySelector('.directory').addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

stage.addEventListener('wheel', event => {
  if (event.ctrlKey || drag) return;
  const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  if (!horizontal && !event.shiftKey) return;
  event.preventDefault();
  const amount = (horizontal ? event.deltaX : event.deltaY) * [1, 16, height][event.deltaMode];
  stopWheel();
  wheelTimer = setTimeout(() => {
    wheelTimer = 0;
    animateTo(Math.round(goal));
  }, 155);
  animateTo(goal + clamp(amount / Math.max(125, stepPixels), -2, 2));
}, { passive: false });

stage.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || drag) return;
  suppressClick = false;
  drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY,
    startPosition: position, x: event.clientX, at: event.timeStamp, speed: 0, active: false };
});

stage.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.startX;
  if (!drag.active) {
    if (Math.abs(dx) <= Math.max(7, Math.abs(event.clientY - drag.startY))) return;
    stopWheel();
    drag.active = true;
    drag.startPosition = position;
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('dragging');
  }
  const elapsed = Math.max(10, event.timeStamp - drag.at);
  const speed = clamp((drag.x - event.clientX) * 1000 / (elapsed * stepPixels), -24, 24);
  drag.speed += (speed - drag.speed) * (1 - Math.exp(-elapsed / 42));
  drag.x = event.clientX;
  drag.at = event.timeStamp;
  animateTo(drag.startPosition - dx / stepPixels);
});

function releaseDrag(event) {
  if (!drag || drag.id !== event.pointerId) return;
  const active = drag.active;
  const flingLimit = compact ? 1.8 : 2.6;
  const momentum = event.type === 'pointerup' && event.timeStamp - drag.at < 95
    ? clamp(drag.speed * .17, -flingLimit, flingLimit)
    : 0;
  drag = null;
  if (!active) return;
  suppressClick = true;
  stage.classList.remove('dragging');
  animateTo(Math.round(goal + momentum));
}

window.addEventListener('pointerup', releaseDrag);
window.addEventListener('pointercancel', releaseDrag);
stage.addEventListener('click', event => {
  if (!suppressClick || !event.detail) return;
  suppressClick = false;
  event.preventDefault();
  event.stopPropagation();
}, true);

function renderList(list, entries) {
  list.replaceChildren(...entries.map(entry => {
    const item = document.createElement('li');
    if (typeof entry === 'string') {
      item.textContent = entry;
    } else {
      const strong = document.createElement('strong');
      strong.textContent = entry.emphasis;
      item.append(strong, entry.text);
    }
    return item;
  }));
}

function showSpeaker(index) {
  flight?.cancel();
  const speaker = speakers[index];
  profilePrint.style.setProperty('--photo-color', speaker.color);
  profilePrint.style.setProperty('--profile-content-fraction', speaker.profileFraming?.contentFraction ?? 1);
  profilePrint.style.setProperty('--profile-frame-aspect', speaker.profileFraming?.aspect ?? '4 / 5');
  profilePrint.replaceChildren(speaker.pending ? placeholder() : portrait(speaker));
  profileField.textContent = speaker.field;
  profileName.textContent = speaker.fullName;
  profileCity.textContent = speaker.city ?? '';
  profileCity.hidden = !speaker.city;
  profileRole.textContent = speaker.pending ? 'Профиль появится после анонса.' : speaker.role ?? '';
  profileRole.hidden = !profileRole.textContent;
  renderList(credentials, speaker.credentials ?? []);
  credentials.hidden = speaker.pending;
  partnership.hidden = !speaker.partnership?.length;
  renderList(partnershipList, speaker.partnership ?? []);
  profileCounter.textContent = formatCount(index);
  profile.scrollTop = 0;
}

function movePortrait(origin, destination) {
  if (compact || reducedMotion.matches || origin?.tagName !== 'IMG' || !origin.complete || !origin.naturalWidth) return;
  const start = origin.getBoundingClientRect();
  const end = destination.getBoundingClientRect();
  if (start.width < 45 || end.width < 45) return;
  const copy = origin.cloneNode();
  copy.className = 'fly-print';
  const destinationStyle = getComputedStyle(destination);
  copy.style.objectFit = destinationStyle.objectFit;
  copy.style.objectPosition = destinationStyle.objectPosition;
  Object.assign(copy.style, { left: `${end.x}px`, top: `${end.y}px`, width: `${end.width}px`, height: `${end.height}px` });
  destination.style.visibility = 'hidden';
  profile.append(copy);
  flight = copy.animate([
    { transformOrigin: 'top left', transform: `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${start.width / end.width}, ${start.height / end.height})` },
    { transformOrigin: 'top left', transform: 'none' },
  ], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
  const cleanUp = () => {
    copy.remove();
    destination.style.visibility = '';
    flight = null;
  };
  flight.finished.then(cleanUp, cleanUp);
}

function openProfile(index, card) {
  if (profile.open) return;
  stopWheel();
  openIndex = index;
  showSpeaker(openIndex);
  profile.showModal();
  profile.scrollTop = 0;
  movePortrait(card.querySelector('.print-photo > img'), profilePrint.firstElementChild);
  animateTo(Math.round(position) + wrap(index - modulo(Math.round(position), total)));
}

function stepProfile(offset) {
  openIndex = modulo(openIndex + offset, total);
  showSpeaker(openIndex);
  profileStatus.textContent = `${speakers[openIndex].fullName}, ${openIndex + 1} из ${total}`;
}

function slideProfile(offset, distance, width) {
  profileGrid.style.removeProperty('transform');
  if (reducedMotion.matches) {
    if (offset) stepProfile(offset);
    return;
  }

  const outgoing = profileGrid.animate([
    { transform: `translateX(${distance}px)` },
    { transform: `translateX(${-offset * width}px)` },
  ], { duration: offset ? 150 : 190, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'forwards' });
  profileSlide = outgoing;
  outgoing.finished.then(() => {
    if (profileSlide !== outgoing || !profile.open) return;
    outgoing.cancel();
    profileSlide = null;
    if (!offset) return;

    stepProfile(offset);
    const incoming = profileGrid.animate([
      { transform: `translateX(${offset * width}px)` },
      { transform: 'none' },
    ], { duration: 245, easing: 'cubic-bezier(.2,.78,.28,1)' });
    profileSlide = incoming;
    incoming.finished.then(() => {
      if (profileSlide === incoming) profileSlide = null;
    }, () => {});
  }, () => {});
}

profileGrid.addEventListener('pointerdown', event => {
  if (!compact || event.pointerType !== 'touch' || !event.isPrimary || profileDrag || profileSlide
    || event.target.closest('button, a')) return;
  profileDrag = { id: event.pointerId, x: event.clientX, y: event.clientY,
    width: profile.clientWidth, distance: 0, active: false };
});

profileGrid.addEventListener('pointermove', event => {
  if (!profileDrag || profileDrag.id !== event.pointerId) return;
  const dx = event.clientX - profileDrag.x;
  const dy = event.clientY - profileDrag.y;
  if (!profileDrag.active) {
    if (Math.abs(dy) > Math.max(9, Math.abs(dx))) {
      profileDrag = null;
      return;
    }
    if (Math.abs(dx) < Math.max(9, Math.abs(dy) * 1.25)) return;
    profileDrag.active = true;
    profileGrid.setPointerCapture(event.pointerId);
  }
  profileDrag.distance = dx;
  if (!reducedMotion.matches) profileGrid.style.transform = `translateX(${dx}px)`;
});

function releaseProfileDrag(event) {
  if (!profileDrag || profileDrag.id !== event.pointerId) return;
  const { active, width, distance } = profileDrag;
  profileDrag = null;
  if (!active) return;

  const threshold = Math.min(70, width * .15);
  const offset = event.type === 'pointerup' && Math.abs(distance) >= threshold ? -Math.sign(distance) : 0;
  slideProfile(offset, distance, width);
}

window.addEventListener('pointerup', releaseProfileDrag);
window.addEventListener('pointercancel', releaseProfileDrag);
document.querySelector('#profile-previous').addEventListener('click', () => {
  if (!profileSlide) stepProfile(-1);
});
document.querySelector('#profile-next').addEventListener('click', () => {
  if (!profileSlide) stepProfile(1);
});
document.querySelector('#back').addEventListener('click', () => profile.close());
document.querySelector('#close').addEventListener('click', () => profile.close());
profile.addEventListener('close', () => {
  profileDrag = null;
  profileSlide?.cancel();
  profileSlide = null;
  profileGrid.style.removeProperty('transform');
  flight?.cancel();
  position = goal = Math.round(position) + wrap(openIndex - modulo(Math.round(position), total));
  velocity = 0;
  drawCards();
  announceSelection();
  cards[openIndex].focus({ preventScroll: true });
});

new ResizeObserver(sizeStage).observe(stage);
sizeStage();
announceSelection();
