const showcase = document.querySelector('.certificate-showcase');
const thumbnails = [...showcase.querySelectorAll('.certificate-thumb')];
const image = showcase.querySelector('.certificate-image');
const count = showcase.querySelector('.certificate-count');
const title = showcase.querySelector('.certificate-copy h3');
const badge = showcase.querySelector('.certificate-badge');
const meta = showcase.querySelector('.certificate-meta');
const description = showcase.querySelector('.certificate-text');
let selected = thumbnails[0];

showcase.addEventListener('click', (event) => {
  const button = event.target.closest('.certificate-thumb');
  if (!button || button === selected) return;

  selected.classList.remove('is-active');
  selected.setAttribute('aria-pressed', 'false');
  button.classList.add('is-active');
  button.setAttribute('aria-pressed', 'true');
  selected = button;

  const details = button.dataset;
  image.alt = details.title;
  image.src = button.querySelector('img').src;
  count.textContent = `${button.querySelector('span').textContent} / ${thumbnails.length}`;
  title.textContent = details.title;
  badge.textContent = details.badge;
  meta.textContent = details.meta;
  description.textContent = details.description;
});
