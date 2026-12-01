(() => {
  const stage = document.querySelector("[data-platform-demo]");
  if (!stage) return;
  const poster = stage.querySelector(".dev-poster");
  const openLink = document.querySelector("[data-full-demo]");
  const mobile = () => stage.clientWidth <= 820;
  let frame;
  let lastMode;
  let section = "msg";

  function sectionFromFrame() {
    return frame?.contentDocument?.documentElement?.dataset.sec || section;
  }
  function urlFor(mode, standalone) {
    const path = mode ? (standalone ? "/karkas-mobile/" : "/karkas-mobile/app.html") : "/karkas/";
    const url = new URL(path, location.origin);
    url.searchParams.set("tour", "value");
    url.searchParams.set("s", section);
    return url.href;
  }
  function update() {
    const mode = mobile();
    if (frame && mode !== lastMode) {
      section = sectionFromFrame();
      lastMode = mode;
      frame.src = urlFor(mode, false);
    }
    if (openLink) openLink.href = urlFor(mode, true);
  }
  function launch(focus) {
    if (frame) return;
    frame = document.createElement("iframe");
    frame.title = "Интерактивная платформа ИИ41";
    frame.allow = "fullscreen; clipboard-write";
    frame.allowFullscreen = true;
    update();
    poster.hidden = true;
    stage.classList.add("is-running");
    stage.append(frame);
    if (focus) frame.focus({preventScroll: true});
  }
  poster.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    launch(true);
  });
  openLink?.addEventListener("click", () => {
    section = sectionFromFrame();
    update();
  });
  new ResizeObserver(update).observe(stage);
  if (stage.dataset.platformDemo === "open") launch(false);
})();
