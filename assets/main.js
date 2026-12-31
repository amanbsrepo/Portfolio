const nav = document.querySelector('.nav');
const menu = document.querySelector('.menu');

// Sun progress in the navigation line
let queued = false;
const onScroll = () => {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  nav.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
  nav.classList.toggle('scrolled', scrollY > 24);
};
const queue = () => {
  if (!queued) { queued = true; requestAnimationFrame(onScroll); }
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
onScroll();

// Mobile menu
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelector('nav').addEventListener('click', () => setMenu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Mark the section in view
const links = new Map([...nav.querySelectorAll('nav a')].map((a) => [a.hash.slice(1), a]));
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) links.get(e.target.id)?.setAttribute('aria-current', 'true');
    else links.get(e.target.id)?.removeAttribute('aria-current');
  }
}, { rootMargin: '-45% 0px -54% 0px' });
links.forEach((_, id) => seen.observe(document.getElementById(id)));

// Project screenshot tabs
document.querySelectorAll('.has-tabs').forEach((box) => {
  const buttons = [...box.querySelectorAll('.tabs button')];
  const images = [...box.querySelectorAll('.shots img')];
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, n) => x.setAttribute('aria-pressed', n === i));
    images.forEach((x, n) => { x.hidden = n !== i; });
  }));
});

// Copy email
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const label = b.textContent;
  let message = 'Copied';
  try { await navigator.clipboard.writeText(b.dataset.copy); }
  catch { message = 'Press and hold to copy'; }
  b.textContent = message;
  document.getElementById('copied').textContent = message === 'Copied' ? 'Email address copied' : message;
  setTimeout(() => { b.textContent = label; }, 2200);
}));
