/* ════════════════════════════════════════════
   services.js — Services Page Renderer
   MAHEY Architect Designer
════════════════════════════════════════════ */

/* ── Full Services Grid ── */
function renderServicesFullGrid() {
  const grid = document.getElementById('services-full-grid');
  if (!grid || typeof SERVICES_FULL === 'undefined') return;

  grid.innerHTML = SERVICES_FULL.map((s, i) => /* html */`
    <article class="service-full-card reveal delay-${(i % 2) + 1}" tabindex="0">
      <div class="service-full-img">
        <img src="${s.img}" alt="${s.alt}" loading="lazy">
      </div>
      <div class="service-full-body">
        <div class="service-full-num">${s.num}</div>
        <div class="service-full-name">${s.name}</div>
        <p class="service-full-desc">${s.desc}</p>
        <div class="service-features">
          ${s.features.map(f => `<span class="service-feature-item">${f}</span>`).join('')}
        </div>
        <a href="contact.html" class="btn-ghost">Start Project →</a>
      </div>
    </article>
  `).join('');

  if (typeof initScrollReveal === 'function') initScrollReveal();
}

/* ── Process Steps ── */
function renderProcessGrid() {
  const grid = document.getElementById('process-grid');
  if (!grid || typeof PROCESS_STEPS === 'undefined') return;

  grid.innerHTML = PROCESS_STEPS.map((step, i) => /* html */`
    <div class="process-step reveal delay-${i + 1}">
      <div class="process-step-num">${step.num}</div>
      <div class="process-icon">${step.icon}</div>
      <div class="process-step-title">${step.title}</div>
      <p class="process-step-desc">${step.desc}</p>
    </div>
  `).join('');

  if (typeof initScrollReveal === 'function') initScrollReveal();
}

/* ── FAQ Accordion ── */
function renderFAQ() {
  const list = document.getElementById('faq-list');
  if (!list || typeof FAQ_ITEMS === 'undefined') return;

  list.innerHTML = FAQ_ITEMS.map((item, i) => /* html */`
    <div class="faq-item">
      <button class="faq-question" data-idx="${i}" aria-expanded="false">
        <span>${item.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer" id="faq-ans-${i}" role="region">
        <p>${item.a}</p>
      </div>
    </div>
  `).join('');

  // Accordion behavior
  list.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen  = btn.classList.contains('open');
      // Close all
      list.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('open');
        b.setAttribute('aria-expanded', 'false');
        const ans = list.querySelector('#faq-ans-' + b.dataset.idx);
        if (ans) ans.classList.remove('open');
      });
      // Open clicked if it was closed
      if (!isOpen) {
        btn.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const ans = list.querySelector('#faq-ans-' + btn.dataset.idx);
        if (ans) ans.classList.add('open');
      }
    });
  });
}

/* ── Patch Services Hero Image ── */
function patchServicesHero() {
  const img = document.querySelector('.services-hero-img');
  if (img && (img.getAttribute('src').includes('services-hero-bg') || !img.getAttribute('src'))) {
    img.src = '../images/facade design.jpg';
  }
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  const boot = () => {
    buildMarquee(MARQUEE_ITEMS);
    renderServicesFullGrid();
    renderProcessGrid();
    renderFAQ();
    patchServicesHero();
  };

  if (typeof buildMarquee === 'function') {
    boot();
  } else {
    window.addEventListener('load', boot);
  }
});