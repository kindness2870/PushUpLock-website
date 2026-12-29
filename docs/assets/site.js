const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('header');
function showMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => showMenu(!header.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

const video = document.querySelector('video');
if (video) {
  const toggle = document.querySelector('.playback');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !reduced.matches && !navigator.connection?.saveData;
  let visible = false;
  function sync() {
    if (visible && enabled && !document.hidden) {
      video.play().catch(() => update());
    } else video.pause();
  }
  function update() {
    toggle.classList.toggle('playing', !video.paused);
    const spanish = document.documentElement.lang === 'es';
    toggle.setAttribute('aria-label', spanish ? (video.paused ? 'Reproducir' : 'Pausar') + ' la vista previa de la app'
      : (video.paused ? 'Play' : 'Pause') + ' app preview');
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => { enabled = video.paused; sync(); });
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  video.addEventListener('error', () => { toggle.hidden = true; });
  reduced.addEventListener('change', () => { enabled = !reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(video);
}
