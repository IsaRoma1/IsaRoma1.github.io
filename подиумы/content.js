"use strict";

{
  // One glint per entry, with a quiet interval while the section is being read.
  if ("IntersectionObserver" in window) {
    const glints = new IntersectionObserver((entries) => {
      for (const {target, isIntersecting} of entries) target.classList.toggle("in-view", isIntersecting);
    });
    document.querySelectorAll(".benefits li").forEach((item) => glints.observe(item));
  }

  const dialog = document.querySelector(".media-dialog");
  const dialogImage = dialog.querySelector(".dialog-image-area img");
  const dialogStatus = dialog.querySelector("[data-dialog-status]");
  let activeGallery;

  function arrowStep(event) {
    if (event.key === "ArrowLeft") return -1;
    if (event.key === "ArrowRight") return 1;
    return 0;
  }

  function showLarge({link, photo, status}) {
    dialogImage.src = link.href;
    dialogImage.alt = photo.alt;
    dialogStatus.textContent = status.textContent;
    dialog.scrollTop = 0;
  }

  function moveDialog(step) {
    activeGallery?.step(step);
  }

  for (const button of dialog.querySelectorAll("[data-dialog-step]")) {
    button.addEventListener("click", () => moveDialog(Number(button.dataset.dialogStep)));
  }

  dialog.addEventListener("keydown", (event) => {
    const step = arrowStep(event);
    if (!step || !activeGallery) return;
    event.preventDefault();
    moveDialog(step);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  dialog.addEventListener("close", () => {
    activeGallery?.link.focus({preventScroll: true});
    activeGallery = undefined;
    dialogImage.removeAttribute("src");
  });

  for (const viewer of document.querySelectorAll("[data-media-viewer]")) {
    const list = [...viewer.querySelectorAll("[data-media-index] a")];
    const link = viewer.querySelector("[data-media-current]");
    const photo = link.querySelector("img");
    const initialSrcset = photo.getAttribute("srcset");
    const controls = viewer.querySelector(".media-controls");
    const status = controls.querySelector(".media-status");
    const label = viewer.dataset.mediaViewer;
    const review = viewer.closest(".review-layout");
    const excerpt = review?.querySelector(".review-quote");
    function describe(source) {
      return source.dataset.caption || source.getAttribute("aria-label");
    }
    photo.alt = describe(list[0]);
    let current = 0;
    let touchStart;
    let touched = false;

    function select(index) {
      list[current].removeAttribute("aria-current");
      current = (index + list.length) % list.length;
      const source = list[current];
      source.setAttribute("aria-current", "true");
      photo.alt = describe(source);
      if (excerpt) {
        excerpt.querySelector("blockquote").textContent = source.dataset.quote;
        excerpt.querySelector("figcaption").textContent = source.dataset.author;
      }
      if (current === 0 && initialSrcset) {
        photo.setAttribute("srcset", initialSrcset);
      } else {
        photo.removeAttribute("srcset");
      }
      photo.src = source.href;
      link.href = source.href;
      status.textContent = label + " " + (current + 1) + " из " + list.length;
      if (activeGallery === gallery) showLarge(gallery);
    }

    const gallery = {link, photo, status, step: (step) => select(current + step)};

    const nextReview = review?.querySelector(".next-review");
    if (nextReview) {
      nextReview.hidden = false;
      nextReview.addEventListener("click", () => gallery.step(1));
    }

    for (const button of controls.querySelectorAll("[data-media-step]")) {
      button.addEventListener("click", () => gallery.step(Number(button.dataset.mediaStep)));
    }

    for (const [index, source] of list.entries()) {
      source.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        select(index);
        link.focus({preventScroll: true});
        link.scrollIntoView({block: "nearest"});
      });
    }

    (review || viewer).addEventListener("keydown", (event) => {
      const step = arrowStep(event);
      if (!step || (event.target !== link && event.target !== nextReview && !controls.contains(event.target))) return;
      event.preventDefault();
      gallery.step(step);
    });

    for (const surface of [link, excerpt].filter(Boolean)) {
      surface.addEventListener("touchstart", (event) => {
        touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
        touched = false;
      }, {passive: true});

      surface.addEventListener("touchend", (event) => {
        if (!touchStart) return;
        const touchEnd = event.changedTouches[0];
        const dx = touchEnd.clientX - touchStart.clientX;
        const dy = touchEnd.clientY - touchStart.clientY;
        touchStart = undefined;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          touched = surface === link;
          gallery.step(dx < 0 ? 1 : -1);
        }
      }, {passive: true});

      surface.addEventListener("touchcancel", () => { touchStart = undefined; }, {passive: true});
    }

    link.addEventListener("click", (event) => {
      if (touched && event.detail !== 0) {
        touched = false;
        event.preventDefault();
        return;
      }
      if (typeof dialog.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activeGallery = gallery;
      dialog.classList.toggle("is-review", label === "Отзыв");
      dialog.setAttribute("aria-label", label === "Отзыв" ? "Увеличенный отзыв покупателя" : "Увеличенное фото");
      showLarge(gallery);
      dialog.showModal();
    });

    if (typeof dialog.showModal === "function") link.setAttribute("aria-haspopup", "dialog");
    controls.hidden = false;
  }

  const videoViewer = document.querySelector("[data-video-viewer]");
  const videos = [...videoViewer.querySelectorAll("video")];
  const videoControls = videoViewer.querySelector(".media-controls");
  const videoStatus = videoControls.querySelector(".media-status");
  const videoLink = videoViewer.querySelector("[data-video-file]");
  let currentVideo = 0;

  function moveVideo(step) {
    videos[currentVideo].pause();
    videos[currentVideo].hidden = true;
    currentVideo = (currentVideo + step + videos.length) % videos.length;
    const video = videos[currentVideo];
    video.hidden = false;
    videoLink.href = video.querySelector("source").src;
    videoStatus.textContent = "Видео " + (currentVideo + 1) + " из " + videos.length;
  }

  for (const button of videoControls.querySelectorAll("[data-video-step]")) {
    button.addEventListener("click", () => moveVideo(Number(button.dataset.videoStep)));
  }
  videoControls.addEventListener("keydown", (event) => {
    const step = arrowStep(event);
    if (!step) return;
    event.preventDefault();
    moveVideo(step);
  });
  for (const video of videos.slice(1)) video.hidden = true;
  videoControls.hidden = false;
}
