/* ==========================================================================
   Hospital Veterinario San Lucas — Lógica Interactiva (Vanilla JS)
   Sede Cabecera del Llano, Bucaramanga, Santander, Colombia.
   ========================================================================== */

(function () {
  'use strict';

  const cfg = window.CLINIC_CONFIG;
  if (!cfg) return;

  const ICONS = {
    stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
    tooth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5.5c-1.5-2-4.5-2.5-6.5-.5C3.7 6.8 4 9.8 5 12c.8 1.8 1.2 4.3 1.7 6.7.3 1.3 1.8 1.5 2.4.3l1.4-2.8a1.6 1.6 0 0 1 3 0l1.4 2.8c.6 1.2 2.1 1 2.4-.3.5-2.4.9-4.9 1.7-6.7 1-2.2 1.3-5.2-.5-7-2-2-5-1.5-6.5.5z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>',
    microscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    alert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function waUrl(message) {
    const num = (cfg.brand.whatsappNumber || '').replace(/\D/g, '');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(message);
  }

  // Formato colombiano es-CO con separador de miles por punto (ej. $85.000, $1.090.000)
  function formatMoney(amount) {
    const rounded = Math.round(Number(amount) || 0);
    const formatted = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return cfg.brand.currency.symbol + formatted;
  }

  function formatDateEs(date) {
    return date.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  /* ---------- 1. Hidratación de Datos & Estado en Vivo ---------- */
  function hydrateBrand() {
    const b = cfg.brand;
    const textMap = {
      name: b.name,
      shortName: b.shortName,
      subtitle: b.subtitle,
      tagline: b.tagline,
      address: b.address,
      neighborhood: b.neighborhood,
      city: b.city,
      phoneDisplay: b.phoneDisplay,
      emergencyPhoneDisplay: b.emergencyPhoneDisplay,
      email: b.email,
      sanitaryLicense: b.sanitaryLicense,
      hoursRegular: b.hours.regularShort,
      hoursSunday: b.hours.sundayShort
    };

    document.querySelectorAll('[data-brand]').forEach(function (el) {
      const key = el.getAttribute('data-brand');
      if (textMap[key]) el.textContent = textMap[key];
    });

    document.querySelectorAll('[data-brand-href]').forEach(function (el) {
      const key = el.getAttribute('data-brand-href');
      if (b[key]) el.setAttribute('href', b[key]);
    });

    document.querySelectorAll('[data-brand-mailto]').forEach(function (el) {
      const key = el.getAttribute('data-brand-mailto');
      if (b[key]) el.setAttribute('href', 'mailto:' + b[key]);
    });

    const defaultWa = waUrl('Hola, quisiera agendar una cita en ' + b.name);
    ['floatWaBtn', 'mobileWaBtn', 'contactWaBtn', 'confirmWaBtn'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.setAttribute('href', defaultWa);
    });

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const printDate = document.getElementById('printDateStamp');
    if (printDate) {
      printDate.textContent = 'Generado el ' + new Date().toLocaleDateString('es-CO', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  }

  function updateLiveStatus() {
    const statusEl = document.getElementById('liveClinicStatus');
    const nextSlotEl = document.getElementById('nextSlotText');
    const now = new Date();
    const day = now.getDay();
    const hourDec = now.getHours() + now.getMinutes() / 60;
    const hours = cfg.brand.schedule[day];
    const isOpen = hours && hourDec >= hours[0] && hourDec < hours[1];

    if (statusEl) {
      const dotClass = isOpen ? 'status-dot' : 'status-dot status-dot--closed';
      const label = isOpen ? 'Consultas abiertas' : 'Guardia 24/7 activa';
      statusEl.innerHTML =
        '<span class="' + dotClass + '" aria-hidden="true"></span>' +
        '<span><strong>' + label + '</strong> <span class="topbar__hours-text">· ' + escapeHtml(cfg.brand.hours.regularShort) + '</span></span>';
    }

    if (nextSlotEl) {
      if (isOpen && hourDec + 1.5 < hours[1]) {
        const nextHour = Math.ceil((hourDec + 0.8) * 2) / 2;
        const hh = Math.floor(nextHour);
        const mm = (nextHour % 1) === 0.5 ? '30' : '00';
        nextSlotEl.textContent = 'Hoy · ' + String(hh).padStart(2, '0') + ':' + mm + ' h';
      } else {
        const tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);
        const tHours = cfg.brand.schedule[tomorrow.getDay()];
        const openH = tHours ? tHours[0] : 9;
        const hh = Math.floor(openH);
        const mm = (openH % 1) === 0.5 ? '30' : '00';
        nextSlotEl.textContent = 'Mañana · ' + String(hh).padStart(2, '0') + ':' + mm + ' h';
      }
    }
  }

  /* ---------- 2. Header Scroll, Menú Móvil & Visibilidad Botón WhatsApp ---------- */
  function initHeaderAndDrawer() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerClose');

    window.addEventListener('scroll', function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive: true });

    // Ocultar suavemente #floatWaBtn cuando el footer sea visible
    const floatWa = document.getElementById('floatWaBtn');
    const footer = document.querySelector('.site-footer');
    if (floatWa && footer && 'IntersectionObserver' in window) {
      const footerObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          floatWa.classList.toggle('is-hidden', entry.isIntersecting);
        });
      }, { threshold: 0.05 });
      footerObs.observe(footer);
    }

    function setDrawer(open) {
      if (!drawer || !backdrop || !toggle) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggle) toggle.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    if (drawer) {
      drawer.querySelectorAll('a, button[data-open-booking]').forEach(function (el) {
        el.addEventListener('click', function () { setDrawer(false); });
      });
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  /* ---------- 3. Gestión Accesible de Modales ---------- */
  let lastFocus = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusable = modal.querySelector('button, select, input, a[href], [tabindex]:not([tabindex="-1"])');
    if (focusable) setTimeout(function () { focusable.focus(); }, 60);
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal.is-open');
    if (!anyOpen) document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function initModalCloseHandlers() {
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', function () {
        closeModal(el.getAttribute('data-close-modal'));
      });
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.is-open').forEach(function (m) {
          closeModal(m.id);
        });
      }
    });
  }

  /* ---------- 4. Especialidades Clínicas & Modal de Detalle ---------- */
  function renderServices(filter) {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    const list = filter === 'todos'
      ? cfg.services
      : cfg.services.filter(function (s) { return s.category === filter; });

    grid.innerHTML = list.map(function (s) {
      const urgentClass = s.id === 'urgencias-uci' ? ' service-card--urgent' : '';
      const chipClass = s.id === 'urgencias-uci' ? 'chip chip--accent' : 'chip';
      return (
        '<article class="service-card' + urgentClass + '">' +
          '<div class="service-card__top">' +
            '<span class="service-card__icon" aria-hidden="true">' + (ICONS[s.icon] || ICONS.stethoscope) + '</span>' +
            '<span class="' + chipClass + '">' + escapeHtml(s.categoryLabel) + '</span>' +
          '</div>' +
          '<h3 class="service-card__title">' + escapeHtml(s.title) + '</h3>' +
          '<p class="service-card__desc">' + escapeHtml(s.shortDesc) + '</p>' +
          '<div class="service-card__meta">' +
            '<span>Duración: ' + escapeHtml(s.duration) + '</span>' +
            '<span class="service-card__price">' + escapeHtml(s.price) + '</span>' +
          '</div>' +
          '<div class="service-card__actions">' +
            '<button type="button" class="service-card__detail-btn" data-open-service="' + escapeHtml(s.id) + '">Ver protocolo</button>' +
            '<button type="button" class="btn btn--outline btn--sm" data-open-booking="' + escapeHtml(s.id) + '">Agendar</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function openServiceDetail(serviceId) {
    const s = cfg.services.find(function (item) { return item.id === serviceId; });
    if (!s) return;

    document.getElementById('serviceModalBadge').textContent = s.categoryLabel;
    document.getElementById('serviceModalTitle').textContent = s.title;
    document.getElementById('serviceModalPrice').textContent = s.price + ' · ' + s.duration;

    const body = document.getElementById('serviceModalBody');
    body.innerHTML =
      '<p style="color:var(--ink-secondary); font-size:0.95rem; line-height:1.66; margin-bottom:0.65rem;">' + escapeHtml(s.summary) + '</p>' +
      '<p style="font-size:0.84rem; color:var(--brand-navy); font-weight:600;">Indicado para: ' + escapeHtml(s.idealFor) + '</p>' +
      '<div class="modal-lists">' +
        '<div class="modal-box">' +
          '<h4>Qué incluye</h4>' +
          '<ul>' + s.includes.map(function (i) { return '<li>' + escapeHtml(i) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="modal-box">' +
          '<h4>Cómo prepararte</h4>' +
          '<ul>' + s.preparation.map(function (p) { return '<li>' + escapeHtml(p) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>';

    const bookBtn = document.getElementById('serviceModalBookBtn');
    bookBtn.onclick = function () {
      closeModal('serviceModal');
      openBookingModal({ serviceId: s.id });
    };

    openModal('serviceModal');
  }

  function initServices() {
    renderServices('todos');
    document.querySelectorAll('[data-service-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-service-filter]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderServices(btn.getAttribute('data-service-filter'));
      });
    });

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-open-service]');
      if (trigger) {
        e.preventDefault();
        openServiceDetail(trigger.getAttribute('data-open-service'));
      }
    });
  }

  /* ---------- 5. Casos Clínicos ---------- */
  function initClinicalCases() {
    const tabsEl = document.getElementById('casesTabs');
    const panelEl = document.getElementById('casePanelContainer');
    if (!tabsEl || !panelEl) return;

    function showCase(index) {
      const c = cfg.clinicalCases[index];
      if (!c) return;

      tabsEl.querySelectorAll('.case-tab').forEach(function (t, i) {
        t.classList.toggle('is-active', i === index);
        t.setAttribute('aria-selected', String(i === index));
      });

      panelEl.innerHTML =
        '<div class="case-panel">' +
          '<div class="case-panel__media">' +
            '<img src="' + escapeHtml(c.image) + '" alt="' + escapeHtml(c.alt) + '" width="1000" height="800" loading="lazy" />' +
          '</div>' +
          '<div>' +
            '<div class="case-panel__badges">' +
              '<span class="chip">' + escapeHtml(c.tag) + '</span>' +
              '<span class="chip chip--accent">' + escapeHtml(c.outcome) + '</span>' +
            '</div>' +
            '<h4 class="case-panel__title">' + escapeHtml(c.title) + '</h4>' +
            '<div class="case-panel__patient">' + escapeHtml(c.patient) + '</div>' +
            '<p class="case-panel__summary">' + escapeHtml(c.summary) + '</p>' +
            '<div class="case-timeline">' +
              '<div class="case-timeline__item"><span class="case-timeline__label">Ingreso</span><span class="case-timeline__text">' + escapeHtml(c.ingreso) + '</span></div>' +
              '<div class="case-timeline__item"><span class="case-timeline__label">Procedimiento</span><span class="case-timeline__text">' + escapeHtml(c.procedimiento) + '</span></div>' +
              '<div class="case-timeline__item"><span class="case-timeline__label">Evolución</span><span class="case-timeline__text">' + escapeHtml(c.evolucion) + '</span></div>' +
            '</div>' +
            '<div class="case-panel__foot">' +
              '<span class="case-panel__doctor">A cargo de <strong>' + escapeHtml(c.doctor) + '</strong></span>' +
              '<button type="button" class="link-arrow" data-open-booking="">Agendar una valoración similar ' + ICONS.arrowRight + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    tabsEl.innerHTML = cfg.clinicalCases.map(function (c, i) {
      return '<button type="button" class="case-tab' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-case-idx="' + i + '">' + escapeHtml(c.tabLabel) + '</button>';
    }).join('');

    tabsEl.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-case-idx]');
      if (btn) showCase(Number(btn.getAttribute('data-case-idx')));
    });

    showCase(0);
  }

  /* ---------- 6. Instalaciones & Tecnología ---------- */
  function initFacilities() {
    const tabsEl = document.getElementById('facilityTabs');
    const showcaseEl = document.getElementById('facilityShowcase');
    if (!tabsEl || !showcaseEl) return;

    function showFacility(index) {
      const f = cfg.facilities[index];
      if (!f) return;

      tabsEl.querySelectorAll('.facility-tab').forEach(function (t, i) {
        t.classList.toggle('is-active', i === index);
        t.setAttribute('aria-selected', String(i === index));
      });

      showcaseEl.innerHTML =
        '<div class="facility-showcase__media">' +
          '<img src="' + escapeHtml(f.image) + '" alt="' + escapeHtml(f.alt) + '" width="1200" height="825" loading="lazy" />' +
        '</div>' +
        '<div class="facility-showcase__body">' +
          '<span class="eyebrow">Área ' + escapeHtml(f.num) + '</span>' +
          '<h3 class="facility-showcase__title">' + escapeHtml(f.title) + '</h3>' +
          '<p class="facility-showcase__desc">' + escapeHtml(f.desc) + '</p>' +
          '<ul class="spec-list">' +
            f.specs.map(function (sp) { return '<li>' + ICONS.check + '<span>' + escapeHtml(sp) + '</span></li>'; }).join('') +
          '</ul>' +
          '<div><button type="button" class="btn btn--primary btn--sm" data-open-booking="">Agendar visita o consulta</button></div>' +
        '</div>';
    }

    tabsEl.innerHTML = cfg.facilities.map(function (f, i) {
      return (
        '<button type="button" class="facility-tab' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-fac-idx="' + i + '">' +
          '<span class="facility-tab__num">' + escapeHtml(f.num) + '</span>' +
          '<span class="facility-tab__label">' + escapeHtml(f.label) + '</span>' +
        '</button>'
      );
    }).join('');

    tabsEl.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-fac-idx]');
      if (btn) showFacility(Number(btn.getAttribute('data-fac-idx')));
    });

    showFacility(0);
  }

  /* ---------- 7. Herramientas Clínicas (Triaje + Calendario Preventivo) ---------- */
  function initTools() {
    const tabTriage = document.getElementById('tabBtnTriage');
    const tabPrev = document.getElementById('tabBtnPreventive');
    const panelTriage = document.getElementById('triagePanel');
    const panelPrev = document.getElementById('preventivePanel');

    function activateTool(name) {
      const isTriage = name === 'triage';
      if (tabTriage && tabPrev && panelTriage && panelPrev) {
        tabTriage.classList.toggle('is-active', isTriage);
        tabTriage.setAttribute('aria-selected', String(isTriage));
        tabPrev.classList.toggle('is-active', !isTriage);
        tabPrev.setAttribute('aria-selected', String(!isTriage));
        panelTriage.hidden = !isTriage;
        panelPrev.hidden = isTriage;
      }
    }

    document.querySelectorAll('[data-tool-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTool(btn.getAttribute('data-tool-tab'));
      });
    });

    document.querySelectorAll('[data-open-tool]').forEach(function (el) {
      el.addEventListener('click', function () {
        activateTool(el.getAttribute('data-open-tool'));
      });
    });

    // Triaje
    let triageSpecies = 'perro';
    const checkedSymptoms = new Set();
    const symContainer = document.getElementById('triageSymptomsContainer');
    const resultEl = document.getElementById('triageResult');
    const resetBtn = document.getElementById('triageResetBtn');

    function renderSymptoms() {
      if (!symContainer) return;
      const groups = cfg.triage[triageSpecies];
      const meta = [
        { key: 'rojo', label: 'Signos de alarma inmediata', cls: 'symptom-group__label--red' },
        { key: 'amarillo', label: 'Atención prioritaria el mismo día', cls: 'symptom-group__label--amber' },
        { key: 'verde', label: 'Consulta programable o revisión', cls: 'symptom-group__label--green' }
      ];

      symContainer.innerHTML = meta.map(function (m) {
        return (
          '<div class="symptom-group">' +
            '<div class="symptom-group__label ' + m.cls + '">' + escapeHtml(m.label) + '</div>' +
            '<div class="symptom-list">' +
              groups[m.key].map(function (item) {
                const checked = checkedSymptoms.has(item.id);
                return (
                  '<label class="symptom-option' + (checked ? ' is-checked' : '') + '" data-level="' + m.key + '">' +
                    '<input type="checkbox" value="' + escapeHtml(item.id) + '" data-level="' + m.key + '" data-label="' + escapeHtml(item.label) + '"' + (checked ? ' checked' : '') + ' />' +
                    '<span>' + escapeHtml(item.label) + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        );
      }).join('');

      symContainer.querySelectorAll('input[type="checkbox"]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          if (inp.checked) {
            checkedSymptoms.add(inp.value);
            inp.closest('.symptom-option').classList.add('is-checked');
          } else {
            checkedSymptoms.delete(inp.value);
            inp.closest('.symptom-option').classList.remove('is-checked');
          }
          renderVerdict();
        });
      });

      renderVerdict();
    }

    function renderVerdict() {
      if (!resultEl) return;
      const groups = cfg.triage[triageSpecies];
      let level = 'none';
      const selectedLabels = [];

      ['verde', 'amarillo', 'rojo'].forEach(function (lvl) {
        groups[lvl].forEach(function (item) {
          if (checkedSymptoms.has(item.id)) {
            level = lvl;
            selectedLabels.push(item.label);
          }
        });
      });

      if (resetBtn) resetBtn.hidden = selectedLabels.length === 0;

      const v = cfg.triage.verdicts[level];
      const modClass = level === 'none' ? '' : ' triage-result--' + level;
      resultEl.className = 'triage-result' + modClass;

      const spText = triageSpecies === 'gato' ? 'gato' : 'perro';
      const waMsg = selectedLabels.length
        ? 'Hola, realicé el triaje en la web para mi ' + spText + '. Síntomas marcados: ' + selectedLabels.join('; ') + '. Necesito orientación.'
        : 'Hola, necesito orientación veterinaria para mi ' + spText + '.';

      let actionsHtml = '';
      if (level === 'rojo') {
        actionsHtml =
          '<a href="' + escapeHtml(cfg.brand.emergencyPhoneHref) + '" class="btn btn--urgent btn--block">' + ICONS.phone + ' Llamar Urgencias ' + escapeHtml(cfg.brand.emergencyPhoneDisplay) + '</a>' +
          '<a href="' + escapeHtml(waUrl(waMsg)) + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--block">Avisar en camino por WhatsApp</a>';
      } else if (level === 'amarillo') {
        actionsHtml =
          '<button type="button" class="btn btn--coral btn--block" data-open-booking="medicina-interna">Pedir cita prioritaria hoy</button>' +
          '<a href="' + escapeHtml(waUrl(waMsg)) + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--block">Enviar síntomas por WhatsApp</a>';
      } else {
        actionsHtml =
          '<button type="button" class="btn btn--primary btn--block" data-open-booking="' + (triageSpecies === 'gato' ? 'medicina-felina' : 'medicina-interna') + '">Agendar consulta regular</button>' +
          '<a href="' + escapeHtml(cfg.brand.emergencyPhoneHref) + '" class="btn btn--outline btn--sm btn--block">Teléfono guardia 24/7</a>';
      }

      resultEl.innerHTML =
        '<span class="triage-result__badge">' + ICONS.alert + '<span>' + escapeHtml(v.badge) + '</span></span>' +
        '<h3 class="triage-result__title">' + escapeHtml(v.title) + '</h3>' +
        '<p class="triage-result__text">' + escapeHtml(v.text) + '</p>' +
        '<ul class="triage-advice">' +
          v.dos.map(function (d) { return '<li>' + ICONS.check + '<span>' + escapeHtml(d) + '</span></li>'; }).join('') +
        '</ul>' +
        '<div class="triage-result__actions">' + actionsHtml + '</div>' +
        '<p class="triage-disclaimer">Orientación informativa: no reemplaza una revisión veterinaria presencial. Si notas que empeora rápido, acude de inmediato.</p>';
    }

    document.querySelectorAll('[data-triage-species]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-triage-species]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        triageSpecies = btn.getAttribute('data-triage-species');
        checkedSymptoms.clear();
        renderSymptoms();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        checkedSymptoms.clear();
        renderSymptoms();
      });
    }

    renderSymptoms();

    // Calculadora Preventiva
    const calcState = { species: 'perro', age: 'adulto', life: 'exterior' };

    function buildSchedule(st) {
      const isDog = st.species === 'perro';
      const isOut = st.life === 'exterior';

      if (st.age === 'cachorro') {
        return isDog
          ? [
              { title: 'Esquema de vacunación', freq: 'Cada 21 días', desc: 'Serie de múltiple canina desde las 6–8 semanas (3 a 4 dosis), rabia y bordetella si visita parques.' },
              { title: 'Desparasitación interna', freq: 'Cada 30 días', desc: 'Control mensual hasta los 6 meses para prevenir parásitos intestinales.' },
              { title: 'Control de pulgas y garrapatas', freq: 'Mensual', desc: 'Pipeta o tableta acorde al peso actual; clave cuando ya sale a jardín o parque.' },
              { title: 'Revisión dental y crecimiento', freq: '5–6 meses', desc: 'Verificación de cambio de dientes, peso ideal y orientación sobre esterilización.' }
            ]
          : [
              { title: 'Esquema de vacunación felina', freq: 'Cada 21–28 días', desc: 'Triple felina (2 a 3 dosis) más rabia. Si sale al patio o convive con otros gatos, valorar leucemia viral (ViLeF).' },
              { title: 'Desparasitación interna', freq: 'Cada 30 días', desc: 'Protección ajustada al peso hasta cumplir los 6 meses.' },
              { title: 'Desparasitación externa', freq: isOut ? 'Mensual' : 'Bimestral', desc: 'Solo productos específicos para gatos (nunca aplicar pipetas de perro).' },
              { title: 'Pruebas rápidas ViLeF / VIF', freq: 'Al ingreso', desc: 'Recomendable antes de convivir con otros gatos en casa o aplicar refuerzo de leucemia.' }
            ];
      }

      if (st.age === 'senior') {
        return isDog
          ? [
              { title: 'Chequeo geriátrico y presión', freq: 'Cada 6 meses', desc: 'Revisión de articulaciones, soplos cardíacos, ganglios, peso y control del dolor.' },
              { title: 'Perfil sanguíneo y parcial de orina', freq: 'Cada 6 meses', desc: 'Panel renal, hepático y tiroides para detectar cambios antes de que aparezcan síntomas.' },
              { title: 'Revisión y profilaxis dental', freq: 'Semestral', desc: 'Control de enfermedad periodontal que puede comprometer corazón y riñones.' },
              { title: 'Vacunas y desparasitación', freq: isOut ? 'Anual / Trimestral' : 'Anual / Semestral', desc: 'Refuerzos según exposición y antiparasitarios ajustados al peso.' }
            ]
          : [
              { title: 'Control renal y de presión', freq: 'Cada 6 meses', desc: 'Seguimiento temprano de enfermedad renal crónica, hipertiroidismo y peso corporal en área silenciosa.' },
              { title: 'Laboratorio geriátrico', freq: 'Cada 6 meses', desc: 'Cuadro hemático, química sanguínea, T4 total y densidad urinaria.' },
              { title: 'Salud oral y articulaciones', freq: 'Semestral', desc: 'Revisión de encías, resorción dental felina y movilidad al saltar o usar el arenero.' },
              { title: 'Vacunas y parásitos', freq: isOut ? 'Anual / Trimestral' : 'Evaluación anual', desc: 'Refuerzos virales y prevención de pulgas incluso en gatos de interior.' }
            ];
      }

      return isDog
        ? [
            { title: 'Vacunación de refuerzo', freq: 'Anual', desc: 'Múltiple canina y rabia una vez al año.' + (isOut ? ' Añadir bordetella si va a peluquería, guardería o parques.' : '') },
            { title: 'Desparasitación interna', freq: isOut ? 'Cada 3 meses' : 'Cada 4–6 meses', desc: 'Rotando principios activos según el riesgo de exposición en paseos.' },
            { title: 'Control de pulgas y garrapatas', freq: isOut ? 'Mensual o trimestral' : 'Cada 3 meses', desc: 'Comprimido masticable o pipeta de larga duración según peso y baños.' },
            { title: 'Odontología y química básica', freq: 'Anual', desc: 'Control de sarro y exámenes de sangre preventivos para tener valores de referencia.' }
          ]
        : [
            { title: 'Vacunación felina', freq: 'Anual', desc: 'Triple felina y rabia.' + (isOut ? ' Mantener refuerzo de leucemia viral (ViLeF) si sale al exterior.' : ' Refuerzos ajustados para gatos de interior.') },
            { title: 'Desparasitación interna', freq: isOut ? 'Cada 3 meses' : 'Cada 6 meses', desc: 'Tabletas o pipetas combinadas fáciles de aplicar sin estrés.' },
            { title: 'Protección externa', freq: isOut ? 'Mensual' : 'Trimestral', desc: 'Las pulgas también entran en la ropa o zapatos; prevenir evita alergias.' },
            { title: 'Revisión dental y peso', freq: 'Anual', desc: 'Chequeo de encías, salud urinaria y ajuste de porción de concentrado.' }
          ];
    }

    function renderSchedule() {
      const grid = document.getElementById('scheduleGrid');
      const title = document.getElementById('scheduleTitle');
      if (!grid || !title) return;

      const spLabel = calcState.species === 'perro' ? 'Perro' : 'Gato';
      const ageLabel = calcState.age === 'cachorro' ? 'cachorro' : (calcState.age === 'senior' ? 'senior (7+ años)' : 'adulto');
      const lifeLabel = calcState.life === 'interior' ? 'de interior' : 'con paseos / acceso exterior';
      title.textContent = 'Guía preventiva anual · ' + spLabel + ' ' + ageLabel + ' ' + lifeLabel;

      const items = buildSchedule(calcState);
      grid.innerHTML = items.map(function (it) {
        return (
          '<article class="schedule-item">' +
            '<div class="schedule-item__head">' +
              '<h4 class="schedule-item__title">' + escapeHtml(it.title) + '</h4>' +
              '<span class="schedule-item__freq">' + escapeHtml(it.freq) + '</span>' +
            '</div>' +
            '<p class="schedule-item__desc">' + escapeHtml(it.desc) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    function bindSegmented(attr, key) {
      document.querySelectorAll('[' + attr + ']').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('[' + attr + ']').forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          calcState[key] = btn.getAttribute(attr);
          renderSchedule();
        });
      });
    }

    bindSegmented('data-calc-species', 'species');
    bindSegmented('data-calc-age', 'age');
    bindSegmented('data-calc-life', 'life');
    renderSchedule();

    const printBtn = document.getElementById('printScheduleBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  /* ---------- 8. Equipo Médico ---------- */
  function initTeam() {
    const grid = document.getElementById('teamGrid');
    if (!grid) return;

    grid.innerHTML = cfg.team.map(function (d) {
      const firstName = d.name.replace(/^(Dra?\.\s+)/i, '').split(' ')[0];
      return (
        '<article class="doctor-card reveal">' +
          '<div class="doctor-card__media">' +
            '<img src="' + escapeHtml(d.image) + '" alt="' + escapeHtml(d.alt) + '" width="800" height="920" loading="lazy" />' +
          '</div>' +
          '<div class="doctor-card__body">' +
            '<span class="doctor-card__role">' + escapeHtml(d.role) + '</span>' +
            '<h3 class="doctor-card__name">' + escapeHtml(d.name) + '</h3>' +
            '<div class="doctor-card__license">' + escapeHtml(d.license) + '</div>' +
            '<p class="doctor-card__quote">“' + escapeHtml(d.quote) + '”</p>' +
            '<button type="button" class="btn btn--outline btn--sm btn--block" data-open-booking="" data-doctor="' + escapeHtml(d.id) + '">Agendar con ' + escapeHtml(firstName) + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ---------- 9. Planes Preventivos (COP con separador de punto) ---------- */
  function initPlans() {
    const grid = document.getElementById('plansGrid');
    if (!grid) return;
    let billing = 'mensual';

    function renderPlans() {
      grid.innerHTML = cfg.plans.map(function (p) {
        const amount = billing === 'mensual' ? p.monthly : p.annual;
        const period = billing === 'mensual' ? '/ mes' : '/ año';
        const btnClass = p.featured ? 'btn btn--inverse btn--block' : 'btn btn--primary btn--block';
        return (
          '<article class="plan-card' + (p.featured ? ' plan-card--featured' : '') + '">' +
            (p.badge ? '<span class="plan-card__badge">' + escapeHtml(p.badge) + '</span>' : '') +
            '<h3 class="plan-card__name">' + escapeHtml(p.name) + '</h3>' +
            '<p class="plan-card__for">' + escapeHtml(p.forWho) + '</p>' +
            '<div class="plan-card__price">' +
              '<span class="plan-card__amount">' + escapeHtml(formatMoney(amount)) + '</span>' +
              '<span class="plan-card__period">' + escapeHtml(period + ' · ' + cfg.brand.currency.code) + '</span>' +
            '</div>' +
            '<ul class="plan-card__features">' +
              p.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
            '<button type="button" class="' + btnClass + '" data-open-booking="medicina-interna" data-plan="' + escapeHtml(p.name + ' (' + billing + ')') + '">Solicitar este plan</button>' +
          '</article>'
        );
      }).join('');
    }

    document.querySelectorAll('[data-billing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-billing]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        billing = btn.getAttribute('data-billing');
        renderPlans();
      });
    });

    renderPlans();
  }

  /* ---------- 10. Reseñas ---------- */
  function initReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;

    function renderReviews(cat) {
      const list = cat === 'todos'
        ? cfg.reviews
        : cfg.reviews.filter(function (r) { return r.category === cat; });

      grid.innerHTML = list.map(function (r) {
        const stars = Array(r.rating).fill(ICONS.star).join('');
        return (
          '<article class="review-card">' +
            '<div class="review-card__top">' +
              '<div class="review-card__stars" aria-label="' + r.rating + ' de 5 estrellas">' + stars + '</div>' +
              '<span class="review-card__date">' + escapeHtml(r.date) + '</span>' +
            '</div>' +
            '<p class="review-card__text">“' + escapeHtml(r.text) + '”</p>' +
            '<div class="review-card__foot">' +
              '<div>' +
                '<div class="review-card__author">' + escapeHtml(r.author) + '</div>' +
                '<div class="review-card__pet">' + escapeHtml(r.pet) + '</div>' +
              '</div>' +
              '<span class="chip chip--neutral">' + escapeHtml(r.categoryLabel) + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    document.querySelectorAll('[data-review-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-review-filter]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderReviews(btn.getAttribute('data-review-filter'));
      });
    });

    renderReviews('todos');
  }

  /* ---------- 11. Guías Educativas & FAQ ---------- */
  function initGuidesAndFaq() {
    const articlesEl = document.getElementById('articlesList');
    const faqEl = document.getElementById('faqList');

    if (articlesEl) {
      articlesEl.innerHTML = cfg.articles.map(function (a) {
        return (
          '<button type="button" class="article-card" data-open-article="' + escapeHtml(a.id) + '">' +
            '<div class="article-card__thumb">' +
              '<img src="' + escapeHtml(a.image) + '" alt="' + escapeHtml(a.alt) + '" width="360" height="240" loading="lazy" />' +
            '</div>' +
            '<div class="article-card__body">' +
              '<span class="article-card__meta">' + escapeHtml(a.category) + ' · ' + escapeHtml(a.readTime) + '</span>' +
              '<h3 class="article-card__title">' + escapeHtml(a.title) + '</h3>' +
              '<p class="article-card__excerpt">' + escapeHtml(a.excerpt) + '</p>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      articlesEl.addEventListener('click', function (e) {
        const card = e.target.closest('[data-open-article]');
        if (!card) return;
        const art = cfg.articles.find(function (x) { return x.id === card.getAttribute('data-open-article'); });
        if (!art) return;

        document.getElementById('articleModalBadge').textContent = art.category + ' · ' + art.readTime;
        document.getElementById('articleModalTitle').textContent = art.title;
        document.getElementById('articleModalBody').innerHTML =
          '<div class="article-reader__hero"><img src="' + escapeHtml(art.image) + '" alt="' + escapeHtml(art.alt) + '" /></div>' +
          '<div class="article-reader__content">' +
            art.paragraphs.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('') +
            '<h4>' + escapeHtml(art.heading) + '</h4>' +
            '<ul class="spec-list" style="margin-bottom:0.2rem;">' +
              art.bullets.map(function (b) { return '<li>' + ICONS.check + '<span>' + escapeHtml(b) + '</span></li>'; }).join('') +
            '</ul>' +
            '<p style="color:var(--brand-navy); font-weight:600;">' + escapeHtml(art.closing) + '</p>' +
          '</div>';

        document.getElementById('articleBookBtn').onclick = function () {
          closeModal('articleModal');
          openBookingModal({});
        };

        openModal('articleModal');
      });
    }

    if (faqEl) {
      faqEl.innerHTML = cfg.faqs.map(function (f, i) {
        return (
          '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
            '<summary>' +
              '<span>' + escapeHtml(f.q) + '</span>' +
              ICONS.plus +
            '</summary>' +
            '<div class="faq-item__answer">' + escapeHtml(f.a) + '</div>' +
          '</details>'
        );
      }).join('');
    }
  }

  /* ---------- 12. Modal de Citas (3 pasos + .ics + WhatsApp) ---------- */
  const bookingState = {
    step: 1,
    days: [],
    selectedDayIdx: 0,
    selectedSlot: '11:00',
    lastEvent: null
  };

  function populateBookingOptions() {
    const svcSel = document.getElementById('bService');
    const docSel = document.getElementById('bDoctor');
    if (svcSel) {
      svcSel.innerHTML = cfg.services.map(function (s) {
        return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.title) + ' (' + escapeHtml(s.price) + ')</option>';
      }).join('');
    }
    if (docSel) {
      docSel.innerHTML =
        '<option value="sin-preferencia">Sin preferencia (primer disponible)</option>' +
        cfg.team.map(function (d) {
          return '<option value="' + escapeHtml(d.id) + '">' + escapeHtml(d.name) + '</option>';
        }).join('');
    }

    const daysEl = document.getElementById('bookingDays');
    const now = new Date();
    bookingState.days = [];
    for (let i = 0; i < 10; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i + 1);
      bookingState.days.push(d);
    }

    if (daysEl) {
      daysEl.innerHTML = bookingState.days.map(function (d, idx) {
        const dow = d.toLocaleDateString('es-CO', { weekday: 'short' }).replace('.', '');
        const num = d.getDate();
        const mon = d.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '');
        return (
          '<button type="button" class="day-btn' + (idx === 0 ? ' is-active' : '') + '" data-day-idx="' + idx + '" role="radio" aria-checked="' + (idx === 0) + '">' +
            '<span class="day-btn__dow">' + escapeHtml(dow) + '</span>' +
            '<span class="day-btn__num">' + num + '</span>' +
            '<span class="day-btn__mon">' + escapeHtml(mon) + '</span>' +
          '</button>'
        );
      }).join('');

      daysEl.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-day-idx]');
        if (!btn) return;
        bookingState.selectedDayIdx = Number(btn.getAttribute('data-day-idx'));
        daysEl.querySelectorAll('.day-btn').forEach(function (b, i) {
          b.classList.toggle('is-active', i === bookingState.selectedDayIdx);
          b.setAttribute('aria-checked', String(i === bookingState.selectedDayIdx));
        });
        renderSlots();
        updateBookingSummary();
      });
    }

    renderSlots();
  }

  function renderSlots() {
    const slotsEl = document.getElementById('bookingSlots');
    if (!slotsEl) return;
    const d = bookingState.days[bookingState.selectedDayIdx];
    const isSunday = d && d.getDay() === 0;
    const isSaturday = d && d.getDay() === 6;
    const slots = isSunday
      ? ['10:00', '11:00', '12:00', '13:00']
      : isSaturday
        ? ['09:30', '10:30', '11:30', '12:30', '14:00', '15:30']
        : ['09:00', '10:00', '11:00', '12:30', '14:00', '16:00', '17:30', '18:30'];

    if (!slots.includes(bookingState.selectedSlot)) {
      bookingState.selectedSlot = slots[0];
    }

    slotsEl.innerHTML = slots.map(function (t) {
      const act = t === bookingState.selectedSlot;
      return '<button type="button" class="slot-btn' + (act ? ' is-active' : '') + '" data-slot="' + t + '" role="radio" aria-checked="' + act + '">' + t + ' h</button>';
    }).join('');

    slotsEl.querySelectorAll('.slot-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        bookingState.selectedSlot = b.getAttribute('data-slot');
        slotsEl.querySelectorAll('.slot-btn').forEach(function (x) {
          const isAct = x === b;
          x.classList.toggle('is-active', isAct);
          x.setAttribute('aria-checked', String(isAct));
        });
        updateBookingSummary();
      });
    });
  }

  function updateBookingSummary() {
    const svcId = document.getElementById('bService').value;
    const svc = cfg.services.find(function (s) { return s.id === svcId; }) || cfg.services[0];
    const day = bookingState.days[bookingState.selectedDayIdx];
    document.getElementById('summaryServiceText').textContent = svc ? svc.title : '';
    document.getElementById('summarySlotText').textContent = day
      ? formatDateEs(day) + ' · ' + bookingState.selectedSlot + ' h'
      : 'Por definir';
  }

  function setBookingStep(step) {
    bookingState.step = step;
    document.querySelectorAll('[data-booking-step]').forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute('data-booking-step')) !== step;
    });

    document.querySelectorAll('[data-step-ind]').forEach(function (ind) {
      const n = Number(ind.getAttribute('data-step-ind'));
      ind.classList.toggle('is-active', n === step);
      ind.classList.toggle('is-done', n < step && step <= 4);
    });

    const stepper = document.getElementById('bookingStepper');
    const summary = document.getElementById('bookingLiveSummary');
    const footer = document.getElementById('bookingModalFooter');
    const backBtn = document.getElementById('bookingBackBtn');
    const nextBtn = document.getElementById('bookingNextBtn');

    if (step === 4) {
      stepper.hidden = true;
      summary.hidden = true;
      footer.hidden = true;
    } else {
      stepper.hidden = false;
      summary.hidden = false;
      footer.hidden = false;
      backBtn.hidden = step === 1;
      nextBtn.textContent = step === 3 ? 'Confirmar cita' : 'Continuar';
    }
    updateBookingSummary();
  }

  function openBookingModal(opts) {
    const options = opts || {};
    const svcSel = document.getElementById('bService');
    const docSel = document.getElementById('bDoctor');
    const notesEl = document.getElementById('bNotes');
    if (options.serviceId && svcSel) svcSel.value = options.serviceId;
    if (options.doctorId && docSel) docSel.value = options.doctorId;
    if (options.planName && notesEl) notesEl.value = 'Interés en ' + options.planName;
    if (options.species) {
      document.getElementById('bSpecies').value = options.species;
    } else if (options.serviceId === 'medicina-felina') {
      document.getElementById('bSpecies').value = 'Gato';
    }
    setBookingStep(1);
    openModal('bookingModal');
  }

  function generateIcsBlob(ev) {
    function pad(n) { return String(n).padStart(2, '0'); }
    function toIcsDate(d) {
      return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
    }
    const end = new Date(ev.start.getTime() + 40 * 60000);
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//San Lucas Vet//Citas//ES',
      'BEGIN:VEVENT',
      'UID:' + ev.code + '@sanlucasvet.co',
      'DTSTAMP:' + toIcsDate(new Date()),
      'DTSTART:' + toIcsDate(ev.start),
      'DTEND:' + toIcsDate(end),
      'SUMMARY:' + ev.summary,
      'LOCATION:' + cfg.brand.address + ', ' + cfg.brand.neighborhood + ', ' + cfg.brand.city,
      'DESCRIPTION:' + ev.description,
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  }

  function initBooking() {
    populateBookingOptions();

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-open-booking]');
      if (!trigger) return;
      e.preventDefault();
      openBookingModal({
        serviceId: trigger.getAttribute('data-open-booking') || '',
        doctorId: trigger.getAttribute('data-doctor') || '',
        planName: trigger.getAttribute('data-plan') || '',
        species: trigger.getAttribute('data-species') || ''
      });
    });

    const svcSel = document.getElementById('bService');
    if (svcSel) svcSel.addEventListener('change', updateBookingSummary);

    document.getElementById('bookingBackBtn').addEventListener('click', function () {
      if (bookingState.step > 1) setBookingStep(bookingState.step - 1);
    });

    document.getElementById('bookingNextBtn').addEventListener('click', function () {
      if (bookingState.step < 3) {
        setBookingStep(bookingState.step + 1);
        return;
      }

      const owner = document.getElementById('bOwner');
      const phone = document.getElementById('bPhone');
      const petName = document.getElementById('bPetName');
      let valid = true;

      [
        { el: owner, ok: owner.value.trim().length >= 2 },
        { el: phone, ok: phone.value.replace(/\D/g, '').length >= 7 },
        { el: petName, ok: petName.value.trim().length >= 1 }
      ].forEach(function (f) {
        f.el.closest('.form-field').classList.toggle('has-error', !f.ok);
        if (!f.ok) valid = false;
      });

      if (!valid) return;

      const svc = cfg.services.find(function (s) { return s.id === svcSel.value; }) || cfg.services[0];
      const docVal = document.getElementById('bDoctor').value;
      const doc = cfg.team.find(function (d) { return d.id === docVal; });
      const species = document.getElementById('bSpecies').value;
      const day = bookingState.days[bookingState.selectedDayIdx];
      const parts = bookingState.selectedSlot.split(':').map(Number);
      const startDate = new Date(day);
      startDate.setHours(parts[0], parts[1], 0, 0);
      const code = 'SLV-' + Math.floor(1000 + Math.random() * 9000);
      const dateStr = formatDateEs(day) + ' · ' + bookingState.selectedSlot + ' h';

      document.getElementById('confirmCode').textContent = code;
      document.getElementById('confirmSummary').innerHTML =
        '<div><span>Servicio</span><strong>' + escapeHtml(svc.title) + '</strong></div>' +
        '<div><span>Fecha y hora</span><strong>' + escapeHtml(dateStr) + '</strong></div>' +
        '<div><span>Paciente</span><strong>' + escapeHtml(petName.value.trim() + ' (' + species + ')') + '</strong></div>' +
        '<div><span>Especialista</span><strong>' + escapeHtml(doc ? doc.name : 'Primer médico disponible') + '</strong></div>';

      const waText =
        'Hola, deseo confirmar mi cita (' + code + ') en ' + cfg.brand.name + '.\n' +
        'Servicio: ' + svc.title + '\n' +
        'Fecha: ' + dateStr + '\n' +
        'Mascota: ' + petName.value.trim() + ' (' + species + ')\n' +
        'Tutor: ' + owner.value.trim() + ' · Tel: ' + phone.value.trim();
      document.getElementById('confirmWaBtn').setAttribute('href', waUrl(waText));

      bookingState.lastEvent = {
        code: code,
        start: startDate,
        summary: 'Cita Veterinaria — ' + petName.value.trim() + ' (' + svc.title + ')',
        description: 'Folio ' + code + '. ' + cfg.brand.name + '. Tel: ' + cfg.brand.phoneDisplay
      };

      setBookingStep(4);
    });

    document.getElementById('downloadIcsBtn').addEventListener('click', function () {
      if (!bookingState.lastEvent) return;
      const blob = generateIcsBlob(bookingState.lastEvent);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = bookingState.lastEvent.code.toLowerCase() + '-sanlucas.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* ---------- 13. Formulario de Contacto & Modales Legales ---------- */
  function initContactAndLegal() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');
    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('cName');
        const phone = document.getElementById('cPhone');
        const message = document.getElementById('cMessage');
        let ok = true;

        [
          { el: name, valid: name.value.trim().length >= 2 },
          { el: phone, valid: phone.value.replace(/\D/g, '').length >= 7 },
          { el: message, valid: message.value.trim().length >= 6 }
        ].forEach(function (item) {
          item.el.closest('.form-field').classList.toggle('has-error', !item.valid);
          if (!item.valid) ok = false;
        });

        if (!ok) {
          feedback.hidden = true;
          return;
        }

        const topic = document.getElementById('cTopic').value;
        const pet = document.getElementById('cPet').value.trim();
        const waFollow = waUrl(
          'Hola, mi nombre es ' + name.value.trim() + '. Motivo: ' + topic +
          (pet ? ' (' + pet + ')' : '') + '. ' + message.value.trim()
        );

        feedback.hidden = false;
        feedback.innerHTML =
          '<strong>Gracias, ' + escapeHtml(name.value.trim()) + '.</strong> Preparamos tu consulta para enviarla al equipo de recepción por <a href="' + escapeHtml(waFollow) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:700;">WhatsApp</a> y darte respuesta prioritaria.';
        form.reset();
      });
    }

    const privacyBtn = document.getElementById('openPrivacyBtn');
    if (privacyBtn) {
      privacyBtn.addEventListener('click', function () {
        openModal('privacyModal');
      });
    }

    const termsBtn = document.getElementById('openTermsBtn');
    if (termsBtn) {
      termsBtn.addEventListener('click', function () {
        openModal('termsModal');
      });
    }
  }

  /* ---------- 14. Reveal discreto ---------- */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 80px 0px' });

    els.forEach(function (el) { obs.observe(el); });

    window.addEventListener('scroll', function () {
      const vh = window.innerHeight || 800;
      els.forEach(function (el) {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < vh + 60) {
          el.classList.add('is-visible');
          obs.unobserve(el);
        }
      });
    }, { passive: true });
  }

  /* ---------- Inicialización ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    hydrateBrand();
    updateLiveStatus();
    initHeaderAndDrawer();
    initModalCloseHandlers();
    initServices();
    initClinicalCases();
    initFacilities();
    initTools();
    initTeam();
    initPlans();
    initReviews();
    initGuidesAndFaq();
    initBooking();
    initContactAndLegal();
    initReveals();
  });
})();
