/* ════════════════════════════════════════════
   utils.js — Core Utilities
   MAHEY Architect Designer
════════════════════════════════════════════ */

/* ── Path Detection ── */
const IS_SUBPAGE = window.location.pathname.includes('/pages/');
const BASE       = IS_SUBPAGE ? '../' : './';
const PAGES      = IS_SUBPAGE ? './'  : 'pages/';

/* ── Load HTML Component ── */
async function loadComponent(containerId, filename) {
  const el = document.getElementById(containerId);
  if (!el) return;

  try {
    const res  = await fetch(BASE + 'components/' + filename);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    let html = await res.text();

    // Replace path placeholders
    html = html.replaceAll('{{base}}',  BASE);
    html = html.replaceAll('{{pages}}', PAGES);

    el.innerHTML = html;

    // Dispatch loaded event
    el.dispatchEvent(new CustomEvent('component:loaded', { bubbles: true }));
  } catch (err) {
    console.warn('[MAHEY] Component load failed:', filename, err);
  }
}

/* ── Init Navbar Behavior ── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const drawer    = document.getElementById('nav-drawer');
  if (!navbar) return;

  // Scroll: add .scrolled class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navbar.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.includes(currentPath) || (currentPath === 'index.html' && href.endsWith('index.html'))) {
      a.classList.add('active');
    }
  });

  // Hamburger toggle
  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
    // Close on drawer link click
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ── Custom Cursor ── */
function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower || window.innerWidth <= 768) return;

  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
  })();

  // Hover expand
  document.querySelectorAll('a, button, [data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    });
  });
}

/* ── Page Loader ── */
function initLoader() {
  const loader  = document.getElementById('page-loader');
  const numEl   = loader ? loader.querySelector('.loader-num') : null;
  if (!loader) return;

  let count = 0;
  const interval = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 18) + 8, 100);
    if (numEl) numEl.textContent = count + '%';
    if (count >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 280);
    }
  }, 60);

  document.body.style.overflow = 'hidden';
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ── Number Counter Animation ── */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const dur    = 1600;
      const step   = 16;
      const total  = Math.floor(dur / step);
      let  current = 0;

      const timer = setInterval(() => {
        current++;
        const val = Math.round(target * (current / total));
        el.textContent = val + suffix;
        if (current >= total) {
          clearInterval(timer);
          el.textContent = target + suffix;
        }
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ── Marquee Builder ── */
function buildMarquee(items) {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const itemsDouble = [...items, ...items]; // double for seamless loop
  track.innerHTML = itemsDouble.map(item =>
    `<span class="marquee-item">${item}</span><span class="marquee-dot">◆</span>`
  ).join('');
}

/* ── Smooth Anchor Scroll ── */
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 90;
      window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
    });
  });
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', async () => {
  initLoader();
  initCursor();
  initAnchorScroll();

  // Load components then init navbar
  await Promise.all([
    loadComponent('navbar-container', 'navbar.html'),
    loadComponent('footer-container', 'footer.html')
  ]);

  initNavbar();
  initScrollReveal();
  initCounters();
});