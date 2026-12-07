/* Rendering and interactions for index.html and projects.html. Content lives in data.js. */

const ICONS = {
  arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3M16 7l3 3M14 9l2 2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
  sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  grad: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
};

const icon = (name, cls = '') =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Projects ---------- */

function thumbHTML(p) {
  const badge = p.confidential ? `<span class="badge-lock">${icon('lock')} Internal · Confidential</span>` : '';
  if (p.thumb) {
    return `<div class="thumb"><img src="${p.thumb}" alt="${esc(p.title)} preview" loading="lazy">${badge}</div>`;
  }
  return `<div class="thumb thumb-mock">
      <div class="mock-grid"></div>
      <div class="mock-icon">${icon(p.mock.icon)}</div>
      <div class="mock-label">${esc(p.mock.label)}</div>${badge}
    </div>`;
}

function cardHTML(p) {
  const tags = p.stack.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
  return `<article class="project-card reveal" data-id="${p.id}" tabindex="0" role="button" aria-label="Open details for ${esc(p.title)}">
    ${thumbHTML(p)}
    <div class="project-body">
      <div class="project-meta"><span>${esc(p.year)}</span><span class="metric">${esc(p.metric)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tags">${tags}</div>
      <span class="link-more">View Project ${icon('arrow')}</span>
    </div>
  </article>`;
}

function renderProjects(el, list) {
  el.innerHTML = list.map(cardHTML).join('');
  observeReveal(el);
}

function linkHTML(l) {
  return `<a class="btn btn-primary btn-sm" href="${l.url}" target="_blank" rel="noopener">${icon(l.icon)} ${esc(l.label)}</a>`;
}

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const modal = document.getElementById('projectModal');
  const flow = p.architecture
    .map((n, i) => `<span class="flow-node">${esc(n)}</span>${i < p.architecture.length - 1 ? `<span class="flow-arrow">${icon('arrow')}</span>` : ''}`)
    .join('');
  const links = p.links.length
    ? p.links.map(linkHTML).join('')
    : p.confidential
      ? `<span class="note">${icon('lock')} Internal system: no public link or data can be shown.</span>`
      : '';
  modal.querySelector('.modal-content').innerHTML = `
    ${thumbHTML(p)}
    <div class="modal-body">
      <p class="eyebrow">${esc(p.year)} · ${esc(p.role)}</p>
      <h2 id="modalTitle">${esc(p.title)}</h2>
      <p class="client">${esc(p.client)}</p>
      <p>${esc(p.description)}</p>
      <h4>Key features</h4>
      <ul class="checklist">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h4>Architecture</h4>
      <div class="flow">${flow}</div>
      <h4>Tech stack</h4>
      <div class="tags">${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="modal-links">${links}</div>
    </div>`;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
}

function initProjects() {
  const featured = document.getElementById('featuredProjects');
  if (featured) renderProjects(featured, PROJECTS.filter((p) => p.featured));

  const all = document.getElementById('allProjects');
  const filters = document.getElementById('projectFilters');
  if (all && filters) {
    filters.innerHTML = CATEGORIES.map(
      (c, i) => `<button class="filter${i === 0 ? ' active' : ''}" data-filter="${c.id}">${c.label}</button>`
    ).join('');
    const apply = (f) => renderProjects(all, f === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(f)));
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('.filter');
      if (!b) return;
      filters.querySelectorAll('.filter').forEach((x) => x.classList.toggle('active', x === b));
      apply(b.dataset.filter);
    });
    apply('all');
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (card) openModal(card.dataset.id);
    if (e.target.matches('.modal, .modal-close, .modal-close *')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Enter' && e.target.classList?.contains('project-card')) openModal(e.target.dataset.id);
  });
}

/* ---------- Skills & experience ---------- */

function initSkills() {
  const el = document.getElementById('skillsGrid');
  if (!el) return;
  el.innerHTML = SKILLS.map(
    (g) => `<div class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <div class="skill-items">${g.items
        .map((s) => {
          const ic = s.icon.startsWith('i:')
            ? `<span class="skill-ico">${icon(s.icon.slice(2))}</span>`
            : `<img class="skill-img${s.invert ? ' invert' : ''}" src="${s.icon}" alt="" loading="lazy">`;
          return `<div class="skill">${ic}<span>${esc(s.name)}</span></div>`;
        })
        .join('')}</div>
    </div>`
  ).join('');
}

function initExperience() {
  const el = document.getElementById('timeline');
  if (!el) return;
  el.innerHTML = EXPERIENCE.map(
    (x) => `<div class="tl-item reveal">
      <div class="tl-dot">${icon(x.education ? 'grad' : 'briefcase')}</div>
      <div class="tl-card">
        <div class="tl-head">
          <div><h3>${esc(x.role)}</h3><p class="tl-company">${esc(x.company)} · ${esc(x.location)}</p></div>
          <span class="tl-period">${esc(x.period)}</span>
        </div>
        <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </div>`
  ).join('');
}

/* ---------- Navigation, CV menu, contact ---------- */

function initNav() {
  const header = document.querySelector('.header');
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('navLinks');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) nav.classList.remove('open');
  });
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section in view (home page only)
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }
}

function initCvMenus() {
  document.querySelectorAll('.cv-menu').forEach((menu) => {
    const btn = menu.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', () =>
    document.querySelectorAll('.cv-menu.open').forEach((m) => {
      m.classList.remove('open');
      m.querySelector('button').setAttribute('aria-expanded', 'false');
    })
  );
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Portfolio inquiry from ${d.get('name')}`;
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
    window.location.href = `mailto:muhammadsepta1009@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------- Reveal on scroll ---------- */

const revealIO =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('visible');
              revealIO.unobserve(en.target);
            }
          }),
        { threshold: 0.12 }
      )
    : null;

function observeReveal(root = document) {
  root.querySelectorAll('.reveal:not(.visible)').forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add('visible')));
}

document.addEventListener('DOMContentLoaded', () => {
  initProjects();
  initSkills();
  initExperience();
  initNav();
  initCvMenus();
  initContactForm();
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  observeReveal();
});
