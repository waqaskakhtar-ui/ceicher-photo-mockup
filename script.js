const menuBtn = document.querySelector('.menu-btn');
const drawer = document.getElementById('nav-drawer');
const closeBtn = document.querySelector('.drawer-close');

function setDrawer(open) {
  if (!drawer || !menuBtn) return;
  drawer.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

if (menuBtn) {
  menuBtn.addEventListener('click', () => setDrawer(true));
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => setDrawer(false));
}

if (drawer) {
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer && !drawer.hidden) {
    setDrawer(false);
  }
});
