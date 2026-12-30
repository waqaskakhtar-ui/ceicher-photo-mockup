const menuBtn = document.querySelector('.menu-btn');
const drawer = document.getElementById('nav-drawer');
const closeBtn = document.querySelector('.drawer-close');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setDrawer(open) {
  if (!drawer || !menuBtn) return;
  drawer.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(true));
if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
if (drawer) {
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
}

// 1. Scroll Reveal + Curtain Shutter Unmask + Metric Count-Up
const revealTargets = document.querySelectorAll('[data-reveal], [data-curtain]');
const counters = document.querySelectorAll('[data-count]');

function animateCount(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = 'true';
  const target = parseInt(el.dataset.count, 10);
  if (prefersReduced || isNaN(target)) {
    el.textContent = String(target);
    return;
  }
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(eased * target));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if (prefersReduced || !('IntersectionObserver' in window)) {
  revealTargets.forEach((el) => el.classList.add('is-in'));
  counters.forEach((el) => animateCount(el));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach((el) => io.observe(el));
}

// 2. Pull-Quote Word-by-Word Scroll Illumination
const quoteEl = document.querySelector('[data-quote-reveal]');
let quoteWords = [];
if (quoteEl && !prefersReduced) {
  const lines = quoteEl.innerHTML.split(/<br\s*\/?>/i);
  quoteEl.innerHTML = lines.map((line) => {
    return line.trim().split(/\s+/).map((w) => `<span class="q-word">${w}</span>`).join(' ');
  }).join('<br>');
  quoteWords = Array.from(quoteEl.querySelectorAll('.q-word'));
}

// 3. Smooth Scroll Engine: Progress Bar, Hero Parallax, Break Image Parallax, Quote Reveal
const progressBar = document.querySelector('.scroll-progress');
const heroInner = document.querySelector('[data-hero-parallax]');
const breakImg = document.querySelector('[data-break-parallax]');
let scrollTicking = false;

function updateScroll() {
  scrollTicking = false;
  const scrollY = window.scrollY;
  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

  if (progressBar) {
    progressBar.style.transform = `scaleX(${Math.min(scrollY / maxScroll, 1)})`;
  }

  if (prefersReduced) return;

  if (heroInner && scrollY < window.innerHeight * 1.1) {
    const p = scrollY / window.innerHeight;
    heroInner.style.transform = `translate3d(0, ${(p * 56).toFixed(1)}px, 0) scale(${(1 - p * 0.04).toFixed(3)})`;
    heroInner.style.opacity = String(Math.max(1 - p * 1.1, 0));
  }

  if (breakImg) {
    const rect = breakImg.parentElement.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh && rect.bottom > 0) {
      const p = (vh - rect.top) / (vh + rect.height);
      const y = (p - 0.5) * 44;
      const scale = 1.1 - p * 0.06;
      breakImg.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
  }

  if (quoteWords.length) {
    const rect = quoteEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(Math.max((vh * 0.85 - rect.top) / (vh * 0.55 + rect.height * 0.5), 0), 1);
    const litCount = Math.round(progress * quoteWords.length);
    quoteWords.forEach((word, i) => {
      word.classList.toggle('is-lit', i < litCount);
    });
  }
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScroll);
  }
}, { passive: true });
updateScroll();

// 4. Subtle 3D Perspective Tilt + Specular Light Sheen on Cards & Feature Frames
if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 6;
      const ry = (x - 0.5) * 6;
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// 5. Interactive Darkroom Lightbox for Portfolio Tiles
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const tiles = Array.from(document.querySelectorAll('[data-lightbox-src]'));
let lbIndex = 0;

function openLightbox(index) {
  if (!lightbox || !tiles[index]) return;
  lbIndex = index;
  const tile = tiles[lbIndex];
  lbImg.src = tile.dataset.lightboxSrc;
  lbImg.alt = tile.dataset.lightboxAlt || '';
  lbCaption.textContent = tile.dataset.lightboxAlt || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  openLightbox((lbIndex + delta + tiles.length) % tiles.length);
}

tiles.forEach((tile, idx) => {
  tile.addEventListener('click', () => openLightbox(idx));
});

if (lightbox) {
  lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lb-prev').addEventListener('click', () => stepLightbox(-1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (drawer && !drawer.hidden) setDrawer(false);
    if (lightbox && !lightbox.hidden) closeLightbox();
  }
  if (lightbox && !lightbox.hidden) {
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'ArrowLeft') stepLightbox(-1);
  }
});
