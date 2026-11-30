/* Geometry is measured in the visual viewport, including when a phone keyboard is open. */
window.KarkasSpotlight = (() => {
  "use strict";
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
  function viewport() {
    const v = window.visualViewport;
    const left = v?.offsetLeft || 0, top = v?.offsetTop || 0;
    const width = v?.width || window.innerWidth, height = v?.height || window.innerHeight;
    return {left, top, right: left + width, bottom: top + height, width, height};
  }
  function bounds(el, view) {
    const b = el.getBoundingClientRect();
    let left = Math.max(b.left, view.left), right = Math.min(b.right, view.right);
    let top = Math.max(b.top, view.top), bottom = Math.min(b.bottom, view.bottom);
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const style = getComputedStyle(a);
      const x = /(auto|scroll|hidden|clip)/.test(style.overflowX);
      const y = /(auto|scroll|hidden|clip)/.test(style.overflowY);
      if (!x && !y) continue;
      const r = a.getBoundingClientRect();
      if (x) { left = Math.max(left, r.left); right = Math.min(right, r.right); }
      if (y) { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
    }
    if (el.closest(".main") && !el.closest(".top,[role=dialog],dialog")) {
      const header = document.querySelector(".main > .top")?.getBoundingClientRect();
      if (header && header.top <= view.top + 24) top = Math.max(top, header.bottom);
    }
    if (right - left < 4 || bottom - top < 4) return null;
    return {left, right, top, bottom};
  }
  function box(el, x, y, w, h) {
    el.style.left = Math.round(x) + "px";
    el.style.top = Math.round(y) + "px";
    el.style.width = Math.max(0, Math.round(w)) + "px";
    el.style.height = Math.max(0, Math.round(h)) + "px";
  }
  function place(layer, target, reveal) {
    const bubble = layer.querySelector(".kt-bubble"), view = viewport();
    let rect = target && bounds(target, view);
    if (target && reveal && (!rect || rect.bottom - rect.top < Math.min(28, target.getBoundingClientRect().height - 1))) {
      target.scrollIntoView({block: "center", inline: "nearest", behavior: "instant"});
      rect = bounds(target, view);
    }
    const shades = layer.querySelectorAll(".kt-shade"), ring = layer.querySelector(".kt-ring");
    const pad = Math.min(10, Math.floor(Math.min(view.width, view.height) / 12)), gap = 12;
    const previousScroll = reveal ? 0 : bubble.scrollTop;
    // Mobile keyboards can resize the visual viewport without changing CSS vh/dvh.
    const frameWidth = Math.max(1, Math.floor(view.width - 2 * pad));
    const frameHeight = Math.max(1, Math.floor(view.height - 2 * pad));
    bubble.style.maxWidth = frameWidth + "px";
    let heightLimit = frameHeight;
    const xMin = view.left + pad, yMin = view.top + pad;
    for (const shade of shades) shade.hidden = !rect;
    ring.hidden = !rect;
    let side, x, y, arrow;
    if (rect) {
      const left = Math.max(view.left, rect.left - 3), right = Math.min(view.right, rect.right + 3);
      const top = Math.max(view.top, rect.top - 3), bottom = Math.min(view.bottom, rect.bottom + 3);
      const cx = (left + right) / 2, cy = (top + bottom) / 2;
      box(shades[0], view.left, view.top, view.width, top - view.top);
      box(shades[1], view.left, bottom, view.width, view.bottom - bottom);
      box(shades[2], view.left, top, left - view.left, bottom - top);
      box(shades[3], right, top, view.right - right, bottom - top);
      box(ring, left, top, right - left, bottom - top);
      const space = {
        right: view.right - pad - right - gap,
        bottom: view.bottom - pad - bottom - gap,
        top: top - gap - yMin,
        left: left - gap - xMin
      };
      const width = bubble.offsetWidth;
      // Reading the full content height leaves a scrolled, constrained tip in place.
      const height = Math.min(frameHeight, Math.max(bubble.offsetHeight, (bubble.scrollHeight || 0) + 2));
      if (space.right >= width) side = "right";
      else if (space.bottom >= height) side = "bottom";
      else if (space.top >= height) side = "top";
      else if (space.left >= width) side = "left";
      else {
        const vertical = space.bottom >= space.top ? "bottom" : "top";
        const horizontal = space.right >= space.left ? "right" : "left";
        if (space[horizontal] >= (space[vertical] < 42 ? 84 : 128) && space[vertical] < Math.min(100, height * .65)) {
          side = horizontal;
          bubble.style.maxWidth = Math.floor(space[side]) + "px";
        } else if (space[vertical] >= 42) {
          side = vertical;
          heightLimit = Math.floor(space[side]);
        } else {
          // A large panel can occupy the whole screen. Keep its centre and most of it visible.
          side = "center";
          heightLimit = Math.min(frameHeight, Math.max(42, Math.floor(frameHeight * .38)));
        }
      }
      bubble.style.maxHeight = heightLimit + "px";
      const w = bubble.offsetWidth, h = bubble.offsetHeight;
      x = clamp(cx - w / 2, xMin, view.right - pad - w);
      y = clamp(cy - h / 2, yMin, view.bottom - pad - h);
      if (side === "right") x = right + gap;
      else if (side === "left") x = left - gap - w;
      else if (side === "top") y = top - gap - h;
      else if (side === "bottom") y = bottom + gap;
      else y = cy > view.top + view.height / 2 ? yMin : view.bottom - pad - h;
      arrow = side === "right" || side === "left" ? cy - y : cx - x;
    } else {
      bubble.style.maxHeight = heightLimit + "px";
      side = "center";
      x = view.right - pad - bubble.offsetWidth;
      y = view.bottom - pad - bubble.offsetHeight;
    }
    const clipped = bubble.scrollHeight > bubble.clientHeight + 1;
    bubble.style.overflowY = clipped ? "auto" : "";
    bubble.style.overscrollBehavior = clipped ? "contain" : "";
    if (bubble.scrollTop !== previousScroll) bubble.scrollTop = previousScroll;
    if (clipped) side = "center"; // The ring remains visible while the coachmark scrolls.
    bubble.dataset.side = side;
    bubble.style.left = Math.round(x) + "px"; bubble.style.top = Math.round(y) + "px";
    bubble.style.setProperty("--kt-arrow", Math.round(arrow || 20) + "px");
  }
  return {place};
})();
