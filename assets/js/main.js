/* Portfolio — Jonathan Rabemananoro
   - Navigation (menu mobile, lien actif, en-tête au défilement)
   - Apparition des sections
   - Réalisations : chargées depuis data/projects.json, filtres et recherche */
(function () {
  'use strict';

  var FAMILIES = {
    'relation-client': 'Relation client augmentée',
    'documents': 'Documents, finance & juridique',
    'rh': 'RH & formation',
    'ecommerce': 'E-commerce & marketing',
    'vision': 'Voix, vision & géospatial',
    'plateformes': 'Plateformes, data & delivery'
  };

  var ROLES = {
    direction: { label: 'Directeur de projet', cls: 'tag--dir' },
    architecte: { label: 'Architecte IA', cls: 'tag--arch' },
    formateur: { label: 'Formateur', cls: 'tag--form' }
  };

  /* ---------- Utilitaires ---------- */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalize(value) {
    return String(value || '').toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function roleTags(roles) {
    return (roles || []).filter(function (r) { return ROLES[r]; }).map(function (r) {
      return '<span class="tag ' + ROLES[r].cls + '">' + ROLES[r].label + '</span>';
    }).join('');
  }

  function benchMark(p) {
    return p.benchmark ? '<span class="bench-mark" title="Indicateur de marché, pas un résultat mesuré sur le projet">Benchmark</span>' : '';
  }

  /* ---------- Navigation ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    toggle.querySelector('.sr-only').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Lien actif selon la section visible
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-menu a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove('is-active'); });
          byId[entry.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Apparition ---------- */
  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  }
  function observeReveal(root) {
    var items = (root || document).querySelectorAll('.reveal:not(.is-visible)');
    Array.prototype.forEach.call(items, function (el) {
      if (revealObserver) revealObserver.observe(el); else el.classList.add('is-visible');
    });
  }
  observeReveal();

  /* ---------- Pied de page ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  var printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  /* ---------- Réalisations ---------- */
  var featuredEl = document.getElementById('featured-projects');
  var gridEl = document.getElementById('project-grid');
  var familyFiltersEl = document.getElementById('family-filters');
  var roleFiltersEl = document.getElementById('role-filters');
  var searchEl = document.getElementById('project-search');
  var countEl = document.getElementById('catalog-count');

  if (!gridEl) return;

  var state = { family: 'all', role: 'all', query: '' };
  var projects = [];

  function renderFeatured(list) {
    featuredEl.innerHTML = list.map(function (p) {
      return '<article class="case reveal">' +
        '<p class="case-domain"><span>' + esc(p.domaine) + '</span><span class="ctx">' + esc(p.contexte) + '</span></p>' +
        '<h3 class="case-title">' + esc(p.titre).replace(/&amp;/g, '<span class="amp">&amp;</span>') + '</h3>' +
        '<p class="case-desc">' + esc(p.description) + '</p>' +
        '<div class="case-impact"><span class="case-impact-inner">' +
          '<span class="case-impact-label">Impact' + benchMark(p) + '</span>' + esc(p.impact) +
        '</span></div>' +
        '<div class="case-foot">' + roleTags(p.roles) + '</div>' +
      '</article>';
    }).join('');
    observeReveal(featuredEl);
  }

  function matches(p) {
    if (state.family !== 'all' && p.famille !== state.family) return false;
    if (state.role !== 'all' && (p.roles || []).indexOf(state.role) === -1) return false;
    if (state.query) {
      var hay = normalize([p.titre, p.domaine, p.description, p.impact, p.contexte, (p.tags || []).join(' ')].join(' '));
      var terms = normalize(state.query).split(/\s+/).filter(Boolean);
      for (var i = 0; i < terms.length; i++) if (hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function renderGrid() {
    var list = projects.filter(matches);
    countEl.textContent = list.length + ' / ' + projects.length;
    if (!list.length) {
      gridEl.innerHTML = '<p class="empty">Aucun cas d\'usage ne correspond à ces critères.</p>';
      return;
    }
    gridEl.innerHTML = list.map(function (p) {
      return '<article class="project">' +
        '<p class="project-domain"><span>' + esc(p.domaine) + '</span><span class="ctx">' + esc(p.contexte) + '</span></p>' +
        '<h4 class="project-title">' + esc(p.titre) + '</h4>' +
        '<p class="project-desc">' + esc(p.description) + '</p>' +
        '<p class="project-impact">' + esc(p.impact) + benchMark(p) + '</p>' +
        '<div class="project-foot">' + roleTags(p.roles) + '</div>' +
      '</article>';
    }).join('');
  }

  function chip(group, value, label, count, pressed) {
    return '<button type="button" class="chip-btn" data-group="' + group + '" data-value="' + esc(value) + '" aria-pressed="' + pressed + '">' +
      esc(label) + (count != null ? ' <span class="n">' + count + '</span>' : '') + '</button>';
  }

  function renderFilters() {
    var famCounts = {};
    projects.forEach(function (p) { famCounts[p.famille] = (famCounts[p.famille] || 0) + 1; });
    var famHtml = '<span class="filters-label">Domaine</span>' + chip('family', 'all', 'Tous', projects.length, true);
    Object.keys(FAMILIES).forEach(function (key) {
      if (famCounts[key]) famHtml += chip('family', key, FAMILIES[key], famCounts[key], false);
    });
    familyFiltersEl.innerHTML = famHtml;

    var roleHtml = '<span class="filters-label">Rôle</span>' + chip('role', 'all', 'Tous les rôles', null, true);
    Object.keys(ROLES).forEach(function (key) {
      var n = projects.filter(function (p) { return (p.roles || []).indexOf(key) !== -1; }).length;
      if (n >= 3) roleHtml += chip('role', key, ROLES[key].label, n, false);
    });
    roleFiltersEl.innerHTML = roleHtml;
  }

  function onFilterClick(e) {
    var btn = e.target.closest('.chip-btn');
    if (!btn) return;
    var group = btn.getAttribute('data-group');
    state[group] = btn.getAttribute('data-value');
    Array.prototype.forEach.call(e.currentTarget.querySelectorAll('.chip-btn'), function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderGrid();
  }

  familyFiltersEl.addEventListener('click', onFilterClick);
  roleFiltersEl.addEventListener('click', onFilterClick);
  searchEl.addEventListener('input', function () {
    state.query = searchEl.value.trim();
    renderGrid();
  });

  fetch('data/projects.json', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      // Le catalogue liste les projets qui ne sont pas déjà en étude de cas
      projects = data.filter(function (p) { return !p.featured; });
      var countStat = document.querySelector('[data-count-projects]');
      if (countStat) countStat.textContent = data.length;
      renderFeatured(data.filter(function (p) { return p.featured; }));
      renderFilters();
      renderGrid();
    })
    .catch(function (err) {
      var msg = location.protocol === 'file:'
        ? 'Les projets se chargent via un serveur web. En local, lancez <code>python -m http.server</code> dans le dossier du site, puis ouvrez http://localhost:8000.'
        : 'Impossible de charger les projets (' + esc(err.message) + ').';
      gridEl.innerHTML = '<p class="empty">' + msg + '</p>';
    });
})();
