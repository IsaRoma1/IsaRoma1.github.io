"use strict";

{
  // One glint per entry, with a quiet interval while the section is being read.
  if ("IntersectionObserver" in window) {
    const glints = new IntersectionObserver((entries) => {
      for (const {target, isIntersecting} of entries) target.classList.toggle("in-view", isIntersecting);
    });
    document.querySelectorAll(".benefits li").forEach((item) => glints.observe(item));
  }

  // Native lazy loading may fetch this photo several screens ahead on slow networks.
  // Leave the connection to the player until the visitor approaches the details.
  const detail = document.querySelector("[data-detail-src]");
  if (detail) {
    const loadDetail = () => {
      detail.src = detail.dataset.detailSrc;
      detail.hidden = false;
    };
    if ("IntersectionObserver" in window) {
      const nearDetail = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        nearDetail.disconnect();
        loadDetail();
      }, {rootMargin: "620px 0px"});
      nearDetail.observe(detail.parentElement);
    } else loadDetail();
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
    const format = photo.closest("picture")?.querySelector("source");
    const firstFormat = format?.srcset;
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
      if (format) format.srcset = current === 0 ? firstFormat : "";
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

// Both entry points use the same video. Never fetch the recording on page load.
{
  const film = document.querySelector("#film");
  const cover = film.querySelector(".cover");
  const player = film.querySelector(".player");
  const video = player.querySelector("video");
  const captions = video.querySelector("track");
  const status = player.querySelector(".film-status");
  const error = player.querySelector(".film-error");
  const quality = player.querySelector("select");
  const chapters = [...film.querySelectorAll(".chapters button")];
  const connection = navigator.connection;
  let loader;
  function clearLoader() {
    clearTimeout(loader);
    player.removeAttribute("data-loading");
  }
  let waiting, pendingTime = 0, attempt = 0, source = "", opener, auto = true;

  function loadCover() {
    if (!player.hidden) return;
    for (const variant of cover.querySelectorAll("source")) variant.srcset = variant.dataset.cover;
    const img = cover.querySelector("img");
    img.src = img.dataset.cover;
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.01) return;
      observer.disconnect();
      loadCover();
    }, {threshold: 0.01});
    observer.observe(film);
  } else loadCover();

  function bestSource() {
    if (connection?.saveData || /2g/.test(connection?.effectiveType) ||
        (connection?.downlink && connection.downlink < 1.15)) return "eco";
    if (connection?.effectiveType === "3g" ||
        (connection?.downlink && connection.downlink < 1.8) ||
        (matchMedia("(max-width:760px)").matches && connection?.type !== "wifi")) return "lite";
    return "hd";
  }
  function position() {
    return video.readyState >= 1 ? video.currentTime : pendingTime;
  }
  function recover() {
    clearLoader();
    clearTimeout(waiting);
    if (player.hidden) return;
    if (source !== "eco") {
      switchSource(source === "hd" ? "lite" : "eco", position(), true);
    } else {
      status.textContent = "";
      error.hidden = false;
    }
  }
  function playNow() {
    clearLoader();
    loader = setTimeout(() => {
      if (!player.hidden && !video.paused && video.readyState < 3) player.setAttribute("data-loading", "");
    }, 350);
    const current = ++attempt;
    video.play().catch(reason => {
      if (current !== attempt || reason.name === "AbortError" || player.hidden) return;
      clearLoader();
      if (reason.name === "NotAllowedError") status.textContent = "Нажмите ▶ в плеере";
      else if (!video.error) recover();
    });
  }
  function switchSource(next, time, resume) {
    ++attempt;
    clearTimeout(waiting);
    error.hidden = true;
    status.textContent = "";
    quality.value = source = next;
    pendingTime = time;
    video.src = "assets/video/review-" + source + ".mp4?v=25";
    if (!captions.hasAttribute("src") && location.protocol !== "file:") captions.src = captions.dataset.track;
    video.currentTime = time;
    video.preload = "metadata";
    if (resume) playNow();
  }
  video.addEventListener("loadedmetadata", () => {
    if (pendingTime && Math.abs(video.currentTime - pendingTime) > 0.5) video.currentTime = pendingTime;
    pendingTime = 0;
  });
  video.addEventListener("error", () => { if (video.error) recover(); });
  video.addEventListener("waiting", () => {
    clearTimeout(waiting);
    if (!auto || source === "eco") return;
    waiting = setTimeout(() => {
      if (!video.paused && video.readyState < 3 && !player.hidden) recover();
    }, source === "hd" ? 3000 : 5000);
  });
  video.addEventListener("pause", clearLoader);
  video.addEventListener("playing", () => {
    clearLoader();
    clearTimeout(waiting);
    status.textContent = "";
  });
  video.addEventListener("timeupdate", () => {
    if (player.hidden) return;
    for (const [i, button] of chapters.entries()) {
      if (video.currentTime >= Number(button.dataset.play) &&
          (!chapters[i+1] || video.currentTime < Number(chapters[i+1].dataset.play))) button.setAttribute("aria-current","true");
      else button.removeAttribute("aria-current");
    }
  });
  quality.addEventListener("change", () => {
    auto = false;
    switchSource(quality.value, position(), !video.paused);
  });
  error.querySelector("button").addEventListener("click", () => switchSource("eco", position(), true));
  for (const clip of document.querySelectorAll("video")) {
    clip.addEventListener("play", () => {
      for (const other of document.querySelectorAll("video")) if (other !== clip && !other.paused) other.pause();
    });
  }
  film.querySelector(".chapters").hidden = false;
  for (const trigger of document.querySelectorAll("[data-play]")) {
    trigger.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (player.hidden || trigger.closest(".hero")) opener = trigger;
      if (!video.poster) video.poster = document.querySelector(".trailer img").src;
      player.hidden = false;
      cover.hidden = true;
      const time = Number(trigger.dataset.play);
      if (!source || video.error) switchSource(auto ? bestSource() : quality.value, time, true);
      else {
        pendingTime = video.readyState ? 0 : time;
        video.currentTime = time;
        playNow();
      }
      film.scrollIntoView({block:"start",behavior:"instant"});
      if (!trigger.closest(".chapters")) video.focus({preventScroll:true});
    });
  }
  function dismiss() {
    clearLoader();
    ++attempt;
    clearTimeout(waiting);
    video.pause();
    player.hidden = true;
    cover.hidden = false;
    if (!cover.querySelector("img").hasAttribute("src")) loadCover();
    error.hidden = true;
    status.textContent = "";
    chapters.forEach(b => b.removeAttribute("aria-current"));
    opener?.focus({preventScroll:true});
    (opener?.closest(".hero") || film).scrollIntoView({block:"start"});
  }
  player.querySelector(".back-film").addEventListener("click", dismiss);
  film.addEventListener("keydown", e => {
    if (e.key === "Escape" && !player.hidden && !document.fullscreenElement && e.target !== quality) dismiss();
  });
}
