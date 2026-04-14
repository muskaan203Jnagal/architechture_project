/* ════════════════════════════════════════════
   services.js — Services Page
   MAHEY Architect Designer
   Depends on: utils.js, data.js
════════════════════════════════════════════ */

'use strict';

function buildNavbar(data) {
  const links = data.links
    .map((l) => {
      const isActive = l.href === 'pages/services.html';
      return `<li><a href="${l.href}"${isActive ? ' class="active"' : ''}>${l.label}</a></li>`;
    })
    .join('');
  const drawerLinks = data.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join('');
  return `
<nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
  <a href="../index.html" class="nav-logo">${data.logo}</a>
  <ul class="nav-links" aria-label="Desktop navigation">${links}</ul>
  <div class="nav-right">
    <a href="${data.cta.href}" class="nav-cta">${data.cta.label}</a>
    <button class="hamburger" id="hamburger" aria-label="Toggle navigation" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="nav-drawer" id="nav-drawer" role="dialog" aria-label="Mobile navigation">
  ${drawerLinks}
  <a href="${data.cta.href}" class="nav-cta">${data.cta.label}</a>
</div>`;
}

function buildServicesFullGrid(services) {
  return services.map((s, i) => `
<div class="service-full-card reveal delay-${(i % 2) + 1}">
  <div class="service-full-img">
    <div class="service-full-img-bg" style="background:${s.bg}"></div>
    <img src="${s.img}" alt="${s.name}" loading="lazy" onerror="this.style.display='none'">
  </div>
  <div class="service-full-body">
    <div class="service-full-num">${s.num}</div>
    <div class="service-full-name">${s.name}</div>
    <p class="service-full-desc">${s.desc}</p>
    <div class="service-features">
      ${s.features.map((f) => `<span class="service-feature-item">${f}</span>`).join('')}
    </div>
    <a href="#contact" class="btn-ghost">Get a Quote</a>
  </div>
</div>`).join('');
}

function buildProcessGrid(steps) {
  return steps.map((s) => `
<div class="process-step reveal">
  <div class="process-step-num">${s.num}</div>
  <div class="process-icon">${s.icon}</div>
  <div class="process-step-title">${s.title}</div>
  <p class="process-step-desc">${s.desc}</p>
</div>`).join('');
}

function buildFAQ(faqItems) {
  return faqItems.map((item, i) => `
<div class="faq-item">
  <button class="faq-question${i === 0 ? ' open' : ''}" aria-expanded="${i === 0}">
    ${item.q}
    <span class="faq-icon">+</span>
  </button>
  <div class="faq-answer${i === 0 ? ' open' : ''}">
    <p>${item.a}</p>
  </div>
</div>`).join('');
}

function buildFooter(data) {
  const cols = data.columns.map((col) => `
<div class="footer-col">
  <h4>${col.heading}</h4>
  <ul>${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
</div>`).join('');
  const socials = data.socials.map((s) => `<a href="${s.href}" aria-label="${s.label}">${s.label}</a>`).join('');
  return `
<footer class="site-footer" id="contact">
  <div class="footer-top">
    <div class="footer-brand">
      <a href="../index.html" class="nav-logo">${SITE_DATA.nav.logo}</a>
      <p>${data.brand}</p>
    </div>
    ${cols}
  </div>
  <div class="footer-bottom">
    <p>${data.copy}</p>
    <div class="footer-socials">${socials}</div>
  </div>
</footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  initLoader(() => document.body.classList.add('loaded'));

  const navContainer    = document.getElementById('navbar-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer)    navContainer.innerHTML    = buildNavbar(SITE_DATA.nav);
  if (footerContainer) footerContainer.innerHTML = buildFooter(SITE_DATA.footer);

  const fullGrid = document.getElementById('services-full-grid');
  if (fullGrid) fullGrid.innerHTML = buildServicesFullGrid(SITE_DATA.servicesFull);

  const processGrid = document.getElementById('process-grid');
  if (processGrid) processGrid.innerHTML = buildProcessGrid(SITE_DATA.process);

  buildMarquee(document.getElementById('marquee-track'), SITE_DATA.marquee);

  const faqList = document.getElementById('faq-list');
  if (faqList) faqList.innerHTML = buildFAQ(SITE_DATA.faq);

  initNavScroll(document.getElementById('navbar'));
  initMobileNav(document.getElementById('hamburger'), document.getElementById('nav-drawer'));
  initScrollReveal();
  initCursor(document.getElementById('cursor'), document.getElementById('cursor-follower'));
  initImgFallbacks();
  initFAQ();
  initActiveNav();
});
