// Mobile navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      mobileMenu.hidden = true;
    });
  });
}

// Interactive Experiences preview swap (desktop hover & keyboard focus)
const expTriggers = document.querySelectorAll('[data-exp-trigger]');
const expPreviews = document.querySelectorAll('[data-exp-img]');

function showExperience(key) {
  expTriggers.forEach((row) => {
    row.classList.toggle('is-active', row.dataset.expTrigger === key);
  });
  expPreviews.forEach((img) => {
    img.classList.toggle('is-visible', img.dataset.expImg === key);
  });
}

expTriggers.forEach((row) => {
  row.addEventListener('mouseenter', () => showExperience(row.dataset.expTrigger));
  row.addEventListener('focus', () => showExperience(row.dataset.expTrigger));
});

// Subtle desktop-only hero parallax (honors reduced motion)
const heroFigure = document.querySelector('[data-parallax="hero"]');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroFigure && !prefersReduced) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking || window.innerWidth <= 1024) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, 650);
      heroFigure.style.transform = `translate3d(0, ${(y * 0.05).toFixed(1)}px, 0)`;
      ticking = false;
    });
  }, { passive: true });
}
