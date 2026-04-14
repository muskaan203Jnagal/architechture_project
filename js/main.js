/* ════════════════════════════════════════════
   main.js — Homepage Renderer
   MAHEY Architect Designer
════════════════════════════════════════════ */

/* ── Services Grid (Homepage Preview) ── */
function renderServicesGrid() {
  const grid = document.getElementById('services-grid');
  if (!grid || typeof SERVICES_HOME === 'undefined') return;

  grid.innerHTML = SERVICES_HOME.map((s, i) => /* html */`
    <article class="service-card reveal delay-${i + 1}" tabindex="0" aria-label="${s.name}">
      <div class="service-img-wrap">
        <img src="${s.img}" alt="${s.alt}" loading="lazy">
      </div>
      <div class="service-body">
        <div class="service-num">${s.num}</div>
        <div class="service-name">${s.name}</div>
        <p class="service-desc">${s.desc}</p>
      </div>
      <a href="${PAGES}${s.href}" class="service-arrow" aria-label="View ${s.name}">→</a>
    </article>
  `).join('');

  // Re-observe new elements
  document.querySelectorAll('#services-grid .reveal').forEach(el => {
    el.classList.remove('visible');
  });
  if (typeof initScrollReveal === 'function') initScrollReveal();
}

/* ── Projects Grid ── */
function renderProjectsGrid() {
  const grid = document.getElementById('projects-grid');
  if (!grid || typeof PROJECTS === 'undefined') return;

  grid.innerHTML = PROJECTS.map((p, i) => /* html */`
    <article class="project-card ${p.size} reveal delay-${i + 1}" tabindex="0" aria-label="${p.title}">
      <div class="project-bg">
        <img src="${p.img}" alt="${p.alt}" loading="lazy">
      </div>
      <div class="project-grid-overlay" aria-hidden="true"></div>
      <div class="project-label-static">
        <span class="project-tag">${p.tag}</span>
      </div>
      <div class="project-info">
        <span class="project-tag">${p.tag}</span>
        <h3 class="project-title">${p.title}</h3>
        <span class="project-view-btn">View Project</span>
      </div>
    </article>
  `).join('');

  if (typeof initScrollReveal === 'function') initScrollReveal();
}

/* ── Testimonials Slider ── */
function renderTestimonials() {
  const container = document.getElementById('testimonials-container');
  if (!container || typeof TESTIMONIALS === 'undefined') return;

  let current = 0;

  container.innerHTML = /* html */`
    <div class="testimonials-track-wrap">
      <div class="testimonials-track" id="t-track">
        ${TESTIMONIALS.map(t => /* html */`
          <div class="testimonial-card">
            <div class="testimonial-quote">"</div>
            <p class="testimonial-text">${t.text}</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">${t.initials}</div>
              <div>
                <div class="testimonial-name">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="testimonials-nav">
      <button class="t-nav-btn" id="t-prev" aria-label="Previous">←</button>
      <div class="t-dots">
        ${TESTIMONIALS.map((_, i) => `<span class="t-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('')}
      </div>
      <button class="t-nav-btn" id="t-next" aria-label="Next">→</button>
    </div>
  `;

  const track   = document.getElementById('t-track');
  const dots    = container.querySelectorAll('.t-dot');
  const perView = window.innerWidth > 768 ? 2 : 1;

  function goTo(idx) {
    const maxIdx = Math.max(0, TESTIMONIALS.length - perView);
    current = Math.max(0, Math.min(idx, maxIdx));
    const cardW = track.querySelector('.testimonial-card').offsetWidth + 28;
    track.style.transform = `translateX(-${current * cardW}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('t-prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('t-next').addEventListener('click', () => goTo(current + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.idx)));

  // Auto-play
  let autoPlay = setInterval(() => goTo((current + 1) % TESTIMONIALS.length), 5000);
  container.addEventListener('mouseenter', () => clearInterval(autoPlay));
  container.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => goTo((current + 1) % TESTIMONIALS.length), 5000);
  });
}

/* ── Why Choose Us ── */
function renderWhyGrid() {
  const grid = document.getElementById('why-grid');
  if (!grid || typeof WHY_ITEMS === 'undefined') return;

  grid.innerHTML = WHY_ITEMS.map((item, i) => /* html */`
    <div class="why-card reveal delay-${(i % 3) + 1}">
      <div class="why-icon">${item.icon}</div>
      <h3 class="why-title">${item.title}</h3>
      <p class="why-desc">${item.desc}</p>
    </div>
  `).join('');

  if (typeof initScrollReveal === 'function') initScrollReveal();
}

/* ── Gallery Strip Images ── */
function patchGalleryStrip() {
  const items = document.querySelectorAll('.gallery-strip-item img');
  const imgs = [
    'images/luxhouse.jpg',
    'images/Commercial Architecture.jpg',
    'images/facade design.jpg',
  ];
  items.forEach((img, i) => {
    if (!img.getAttribute('src') || img.getAttribute('src').includes('house1') || img.getAttribute('src').includes('house2') || img.getAttribute('src').includes('house3')) {
      if (imgs[i]) img.src = imgs[i];
    }
  });
}

/* ── About Visual ── */
function patchAboutVisual() {
  const img = document.querySelector('.philosophy-visual img');
  if (img && (img.getAttribute('src').includes('about-visual') || !img.getAttribute('src'))) {
    img.src = 'images/Interior Planning.jpg';
  }
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  // Wait for utils.js to load components
  const boot = () => {
    buildMarquee(MARQUEE_ITEMS);
    renderServicesGrid();
    renderProjectsGrid();
    renderTestimonials();
    renderWhyGrid();
    patchGalleryStrip();
    patchAboutVisual();
  };

  // If utils.js already loaded, run immediately
  if (typeof buildMarquee === 'function') {
    boot();
  } else {
    window.addEventListener('load', boot);
  }
});