/* ════════════════════════════════════════════
   main.js — Home Page (index.html) Entry Point
   MAHEY Architect Designer
   Depends on: utils.js, data.js
════════════════════════════════════════════ */

'use strict';

function buildNavbar(data, activePage) {
  const links = data.links
    .map((l) => {
      const isActive = l.href === activePage || l.active;
      return `<li><a href="${l.href}"${isActive ? ' class="active"' : ''}>${l.label}</a></li>`;
    })
    .join('');
  const drawerLinks = data.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join('');
  return `
<nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
  <a href="index.html" class="nav-logo">${data.logo}</a>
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

function buildServiceCards(services) {
  return services.map((s, i) => `
<div class="service-card reveal delay-${i + 1}">
  <div class="service-img-wrap">
    <div class="service-img-bg" style="background:${s.bg}"></div>
    <img src="${s.img}" alt="${s.name}" data-bg-fallback="${s.bg}" loading="lazy" onerror="this.style.display='none'">
  </div>
  <div class="service-body">
    <div class="service-num">${s.num}</div>
    <div class="service-name">${s.name}</div>
    <p class="service-desc">${s.desc}</p>
  </div>
  <div class="service-arrow" aria-hidden="true">→</div>
</div>`).join('');
}

function buildProjectCards(projects) {
  return projects.map((p, i) => `
<div class="project-card ${p.size} reveal delay-${i + 1}">
  <div class="project-bg" style="background:${p.bg}">
    <img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.style.display='none'">
  </div>
  <div class="project-grid-overlay"></div>
  <div class="project-label-static">
    <div class="project-tag">${p.tag}</div>
  </div>
  <div class="project-info">
    <div class="project-tag">${p.tag}</div>
    <div class="project-title">${p.title}</div>
    <span class="project-view-btn">View Project</span>
  </div>
</div>`).join('');
}

function buildTestimonials(testimonials) {
  const cards = testimonials.map((t) => `
<div class="testimonial-card">
  <div class="testimonial-quote">"</div>
  <p class="testimonial-text">${t.quote}</p>
  <div class="testimonial-author">
    <div class="testimonial-avatar">${t.initial}</div>
    <div>
      <div class="testimonial-name">${t.name}</div>
      <div class="testimonial-role">${t.role}</div>
    </div>
  </div>
</div>`).join('');
  const dots = testimonials.map((_, i) =>
    `<span class="t-dot${i === 0 ? ' active' : ''}" aria-label="Testimonial ${i + 1}"></span>`
  ).join('');
  return `
<div class="testimonials-track-wrap">
  <div class="testimonials-track">${cards}</div>
</div>
<div class="testimonials-nav">
  <button class="t-nav-btn t-prev" aria-label="Previous">←</button>
  <div class="t-dots">${dots}</div>
  <button class="t-nav-btn t-next" aria-label="Next">→</button>
</div>`;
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
      <a href="index.html" class="nav-logo">${SITE_DATA.nav.logo}</a>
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
  initLoader(() => { document.body.classList.add('loaded'); });

  const navContainer    = document.getElementById('navbar-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer)    navContainer.innerHTML    = buildNavbar(SITE_DATA.nav, 'index.html');
  if (footerContainer) footerContainer.innerHTML = buildFooter(SITE_DATA.footer);

  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid) servicesGrid.innerHTML = buildServiceCards(SITE_DATA.services);

  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) projectsGrid.innerHTML = buildProjectCards(SITE_DATA.projects);

  const testimonialsContainer = document.getElementById('testimonials-container');
  if (testimonialsContainer) testimonialsContainer.innerHTML = buildTestimonials(SITE_DATA.testimonials);

  buildMarquee(document.getElementById('marquee-track'), SITE_DATA.marquee);

  initNavScroll(document.getElementById('navbar'));
  initMobileNav(document.getElementById('hamburger'), document.getElementById('nav-drawer'));
  initScrollReveal();
  initCursor(document.getElementById('cursor'), document.getElementById('cursor-follower'));
  initCounters();
  initTestimonialsSlider();
  initImgFallbacks();
  initParallax();
  initActiveNav();

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.service-card');
    if (card) window.location.href = 'pages/services.html';
  });
});
