/* ════════════════════════════════════════════
   utils.js — Shared Utility Functions
   ARCHVISION Architecture Studio
════════════════════════════════════════════ */

'use strict';

/* ── Page Loader ── */
function initLoader(callback) {
  const loader = document.getElementById('page-loader');
  if (!loader) { if (callback) callback(); return; }
  let count = 0;
  const numEl = loader.querySelector('.loader-num');
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 4;
    if (count >= 100) { count = 100; clearInterval(interval); }
    if (numEl) numEl.textContent = count + '%';
    if (count >= 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        if (callback) callback();
      }, 300);
    }
  }, 45);
}

/* ── Custom Cursor ── */
function initCursor(dotEl, followerEl) {
  if (!dotEl || !followerEl) return;
  if (window.matchMedia('(hover:none)').matches) {
    dotEl.style.display = 'none'; followerEl.style.display = 'none'; return;
  }
  let mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dotEl.style.left = mx + 'px'; dotEl.style.top = my + 'px';
  });
  (function loop() {
    fx += (mx - fx) * 0.11; fy += (my - fy) * 0.11;
    followerEl.style.left = fx + 'px'; followerEl.style.top = fy + 'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.service-card,.project-card,.service-full-card').forEach((el) => {
    el.addEventListener('mouseenter', () => { dotEl.classList.add('active'); followerEl.classList.add('active'); });
    el.addEventListener('mouseleave', () => { dotEl.classList.remove('active'); followerEl.classList.remove('active'); });
  });
}

/* ── Navbar Scroll ── */
function initNavScroll(navEl, threshold = 60) {
  if (!navEl) return;
  const update = () => navEl.classList.toggle('scrolled', window.scrollY > threshold);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Active Nav Link Highlighting ── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id],footer[id]');
  const links = document.querySelectorAll('.nav-links a');
  if (!sections.length || !links.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => {
            const href = a.getAttribute('href');
            a.classList.toggle('active', href === '#' + e.target.id || href === e.target.id);
          });
        }
      });
    },
    { threshold: 0.3 }
  );
  sections.forEach((s) => obs.observe(s));
}

/* ── Mobile Nav ── */
function initMobileNav(hamburger, drawer) {
  if (!hamburger || !drawer) return;
  const toggle = (force) => {
    const open = force !== undefined ? force : !drawer.classList.contains('open');
    drawer.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger.addEventListener('click', () => toggle());
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
}

/* ── Scroll Reveal ── */
function initScrollReveal(selector = '.reveal,.reveal-left,.reveal-right') {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
}

/* ── Marquee Builder ── */
function buildMarquee(trackEl, items) {
  if (!trackEl || !items.length) return;
  const doubled = [...items, ...items, ...items];
  trackEl.innerHTML = doubled
    .map((item) => `<span class="marquee-item">${item}</span><span class="marquee-dot">◆</span>`)
    .join('');
}

/* ── Counter Animation ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent, 10);
  if (isNaN(target)) return;
  const dur = 1600;
  const start = performance.now();
  const suffix = el.dataset.suffix || '';
  const frame = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const val = Math.floor(p * p * target);
    el.textContent = val + suffix;
    if (p < 1) requestAnimationFrame(frame);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(frame);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => obs.observe(c));
}

/* ── Testimonials Slider ── */
function initTestimonialsSlider() {
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.t-dot');
  const prevBtn = document.querySelector('.t-prev');
  const nextBtn = document.querySelector('.t-next');
  if (!track) return;

  let current = 0;
  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  const visibleCount = () => window.innerWidth <= 768 ? 1 : 2;

  const go = (idx) => {
    const vis = visibleCount();
    const max = Math.max(0, total - vis);
    current = Math.max(0, Math.min(idx, max));
    const cardW = cards[0].offsetWidth + 28;
    track.style.transform = `translateX(-${current * cardW}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  if (prevBtn) prevBtn.addEventListener('click', () => go(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  // Auto play
  let timer = setInterval(() => go(current + 1 > total - visibleCount() ? 0 : current + 1), 5000);
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => go(current + 1 > total - visibleCount() ? 0 : current + 1), 5000);
  });
  window.addEventListener('resize', () => go(0));
  go(0);
}

/* ── FAQ Accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-question.open').forEach((b) => {
        b.classList.remove('open');
        b.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) { btn.classList.add('open'); answer.classList.add('open'); }
    });
  });
}

/* ── Image fallback to gradient ── */
function initImgFallbacks() {
  document.querySelectorAll('img[data-bg-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const wrap = img.parentElement;
      if (wrap) {
        const fb = document.createElement('div');
        fb.style.cssText = `position:absolute;inset:0;background:${img.dataset.bgFallback}`;
        wrap.appendChild(fb);
        img.style.display = 'none';
      }
    });
  });
}

/* ── Parallax (subtle) ── */
function initParallax() {
  const hero = document.querySelector('.hero-img, .services-hero-img');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.transform = `scale(1.06) translateY(${y * 0.2}px)`;
  }, { passive: true });
}
