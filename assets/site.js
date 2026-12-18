/* ==========================================================================
   AETHER TIMI — Shared Interactive Engine (5-Page Studio Architecture)
   ========================================================================== */
(function () {
  'use strict';

  var D = window.AETHER_DATA;
  if (!D) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function waUrl(text) {
    return 'https://wa.me/' + D.studio.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  /* ========================================================================
     1. THEME TOGGLE & LIVE VISUAL STYLE EDITIONS (8 Skins across all 5 pages)
     ======================================================================== */
  var VALID_EDITIONS = ['classic', 'bento', 'swiss'];
  var EDITION_META_COLORS = {
    classic: null,
    bento: '#F5F5F7',
    swiss: '#F8F8F6'
  };

  function getActiveEdition() {
    var ed = document.documentElement.getAttribute('data-edition');
    return VALID_EDITIONS.indexOf(ed) !== -1 ? ed : 'classic';
  }

  function applyEdition(id) {
    var clean = VALID_EDITIONS.indexOf(id) !== -1 ? id : 'classic';
    if (clean === 'classic') {
      document.documentElement.removeAttribute('data-edition');
      try { sessionStorage.removeItem('aether-edition'); } catch (e) {}
    } else {
      document.documentElement.setAttribute('data-edition', clean);
      try { sessionStorage.setItem('aether-edition', clean); } catch (e) {}
    }
    var meta = $('meta[name="theme-color"]');
    if (meta) {
      if (EDITION_META_COLORS[clean]) {
        meta.setAttribute('content', EDITION_META_COLORS[clean]);
      } else {
        var t = document.documentElement.getAttribute('data-theme') || 'light';
        meta.setAttribute('content', t === 'dark' ? '#0F0E0D' : '#F6F2EB');
      }
    }
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.hidden = clean !== 'classic';
    var edObj = D.editions.find(function (e) { return e.id === clean; });
    $$('[data-open-editions]').forEach(function (btn) {
      btn.textContent = clean === 'classic' ? 'Style Editions (3) ↗' : 'Style: ' + (edObj ? edObj.name : clean) + ' (3) ↗';
    });
    var resetBtn = $('#edition-reset-pill');
    if (resetBtn) {
      resetBtn.hidden = clean === 'classic';
      if (clean !== 'classic') resetBtn.textContent = 'Reset to Studio Main';
    }
    $$('#editions-modal .edition-card').forEach(function (card) {
      var cid = card.getAttribute('data-edition-select');
      var isAct = cid === clean;
      if (isAct) card.setAttribute('aria-current', 'page');
      else card.removeAttribute('aria-current');
      var titleEl = $('strong', card);
      var item = D.editions.find(function (e) { return e.id === cid; });
      if (titleEl && item) titleEl.textContent = item.name + (isAct ? ' · Active' : '');
    });
  }

  var SUN_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  var MOON_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function applyTheme(theme) {
    var root = document.documentElement;
    var active = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', active);
    if (getActiveEdition() === 'classic') {
      var meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', active === 'dark' ? '#0F0E0D' : '#F6F2EB');
    }
    var btn = $('#themeBtn');
    if (btn) {
      if (!btn.querySelector('.ts-thumb')) {
        btn.innerHTML = '<span class="ts-ico ts-sun" aria-hidden="true">' + SUN_SVG + '</span><span class="ts-ico ts-moon" aria-hidden="true">' + MOON_SVG + '</span><span class="ts-thumb" aria-hidden="true"></span>';
      }
      var isDark = active === 'dark';
      var label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
      btn.setAttribute('role', 'switch');
      btn.setAttribute('aria-checked', String(isDark));
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  function initTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current);
    applyEdition(getActiveEdition());
    var btn = $('#themeBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        if (getActiveEdition() !== 'classic') applyEdition('classic');
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('aether-theme', next); } catch (e) {}
        applyTheme(next);
      });
    }
  }

  /* ========================================================================
     2. MOBILE NAVIGATION DRAWER (with dimmed backdrop & Escape close)
     ======================================================================== */
  function initNav() {
    var menuBtn = $('#menuBtn');
    var navLinks = $('#navLinks');
    var backdrop = $('#navBackdrop');
    if (!menuBtn || !navLinks) return;

    function setOpen(open) {
      navLinks.classList.toggle('open', open);
      if (backdrop) backdrop.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }

    menuBtn.addEventListener('click', function () {
      setOpen(!navLinks.classList.contains('open'));
    });
    if (backdrop) {
      backdrop.addEventListener('click', function () { setOpen(false); });
    }
    $$('a', navLinks).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* ========================================================================
     3. SCROLL PROGRESS & REVEALS
     ======================================================================== */
  function initScroll() {
    var bar = $('#scroll-progress');
    if (bar) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var max = document.documentElement.scrollHeight - window.innerHeight;
          var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
          bar.style.transform = 'scaleX(' + pct + ')';
          ticking = false;
        });
      }, { passive: true });
    }

    var els = $$('.rv');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    function revealForHash() {
      var hash = window.location.hash;
      if (!hash || hash.length < 2) return;
      var target = null;
      try { target = $(hash); } catch (e) {}
      if (!target) return;
      var targetTop = target.getBoundingClientRect().top + window.scrollY;
      els.forEach(function (el) {
        var elTop = el.getBoundingClientRect().top + window.scrollY;
        if (el === target || el.contains(target) || elTop <= targetTop + window.innerHeight) {
          el.classList.add('in');
        }
      });
    }

    revealForHash();
    window.addEventListener('hashchange', revealForHash);

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -20px 0px' });
    els.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });

    // Also reveal any sections skipped past during rapid scrolling (e.g. pressing End)
    window.addEventListener('scroll', function () {
      var vh = window.innerHeight || 800;
      els.forEach(function (el) {
        if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { passive: true });
  }

  /* ========================================================================
     4. FOCUS-TRAPPED MODALS (Live Preview & Subtle Footer Editions)
     ======================================================================== */
  var lastFocused = null;
  var activeModal = null;

  function getFocusable(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openModal(modal) {
    if (!modal) return;
    lastFocused = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var focusables = getFocusable(modal);
    if (focusables.length) focusables[0].focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (modal.id === 'pv-modal') {
      var iframe = $('#pv-iframe');
      if (iframe) iframe.src = 'about:blank';
    }
    activeModal = null;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      closeModal(activeModal);
      return;
    }
    if (e.key === 'Tab') {
      var focusables = getFocusable(activeModal);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function mountModals() {
    if (!$('#pv-modal')) {
      var pv = document.createElement('div');
      pv.id = 'pv-modal';
      pv.className = 'modal-backdrop';
      pv.setAttribute('role', 'dialog');
      pv.setAttribute('aria-modal', 'true');
      pv.setAttribute('aria-labelledby', 'pv-title');
      pv.hidden = true;
      pv.innerHTML =
        '<div class="modal-box">' +
          '<div class="modal-head">' +
            '<div><span class="mono" style="display:block">Interactive Live Preview</span><strong id="pv-title" style="font-family:var(--serif);font-size:18px;font-weight:400"></strong></div>' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">' +
              '<div class="modal-seg" role="group" aria-label="Preview viewport">' +
                '<button type="button" id="pv-desk" class="active" aria-pressed="true">Desktop</button>' +
                '<button type="button" id="pv-phone" aria-pressed="false">Phone</button>' +
              '</div>' +
              '<a id="pv-ext" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">Open live site ↗</a>' +
              '<a id="pv-build" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Start similar ↗</a>' +
              '<button type="button" class="icon-btn" data-close-modal aria-label="Close preview">✕</button>' +
            '</div>' +
          '</div>' +
          '<div class="pv-frame-wrap" id="pv-wrap">' +
            '<div class="pv-loader" id="pv-loader" aria-live="polite">' +
              '<span class="mono" style="color:#C98A5B">Loading Live Preview</span>' +
              '<div class="pv-loader-bar" aria-hidden="true"></div>' +
              '<p id="pv-loader-note" style="font-size:13px;color:#A59B8E;max-width:34ch">Connecting to the live project deployment…</p>' +
            '</div>' +
            '<iframe id="pv-iframe" title="Live project preview" sandbox="allow-scripts allow-same-origin allow-popups allow-forms"></iframe>' +
          '</div>' +
        '</div>';
      document.body.appendChild(pv);

      var pvIframe = $('#pv-iframe', pv);
      var pvLoader = $('#pv-loader', pv);
      if (pvIframe && pvLoader) {
        pvIframe.addEventListener('load', function () {
          if (pvIframe.src && pvIframe.src !== 'about:blank') pvLoader.hidden = true;
        });
      }

      pv.addEventListener('click', function (e) {
        if (e.target === pv || e.target.closest('[data-close-modal]')) closeModal(pv);
      });
      $('#pv-desk', pv).addEventListener('click', function () {
        $('#pv-wrap', pv).classList.remove('phone');
        this.classList.add('active'); this.setAttribute('aria-pressed', 'true');
        $('#pv-phone', pv).classList.remove('active'); $('#pv-phone', pv).setAttribute('aria-pressed', 'false');
      });
      $('#pv-phone', pv).addEventListener('click', function () {
        $('#pv-wrap', pv).classList.add('phone');
        this.classList.add('active'); this.setAttribute('aria-pressed', 'true');
        $('#pv-desk', pv).classList.remove('active'); $('#pv-desk', pv).setAttribute('aria-pressed', 'false');
      });
    }

    if (!$('#editions-modal')) {
      var ed = document.createElement('div');
      ed.id = 'editions-modal';
      ed.className = 'modal-backdrop';
      ed.setAttribute('role', 'dialog');
      ed.setAttribute('aria-modal', 'true');
      ed.setAttribute('aria-labelledby', 'ed-title');
      ed.hidden = true;
      var activeEd = getActiveEdition();
      var cards = D.editions.map(function (item) {
        var dots = item.colors.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join('');
        var isAct = item.id === activeEd;
        var cur = isAct ? ' aria-current="page"' : '';
        return '<button type="button" class="edition-card" data-edition-select="' + item.id + '"' + cur + ' style="text-align:left">' +
          '<div class="edition-swatches">' + dots + '</div>' +
          '<strong style="font-family:var(--serif);font-size:18px;font-weight:400">' + item.name + (isAct ? ' · Active' : '') + '</strong>' +
          '<span class="muted" style="font-size:13.5px">' + item.vibe + '</span>' +
        '</button>';
      }).join('');
      ed.innerHTML =
        '<div class="modal-box" style="max-width:740px">' +
          '<div class="modal-head">' +
            '<div><span class="mono" style="display:block">Live Style Skins · Applied Across All 5 Pages</span><strong id="ed-title" style="font-family:var(--serif);font-size:19px;font-weight:400">Studio Style Editions (3)</strong></div>' +
            '<button type="button" class="icon-btn" data-close-modal aria-label="Close editions">✕</button>' +
          '</div>' +
          '<div class="editions-grid">' + cards + '</div>' +
        '</div>';
      document.body.appendChild(ed);

      ed.addEventListener('click', function (e) {
        var pick = e.target.closest('[data-edition-select]');
        if (pick) {
          applyEdition(pick.getAttribute('data-edition-select'));
          closeModal(ed);
          return;
        }
        if (e.target === ed || e.target.closest('[data-close-modal]')) closeModal(ed);
      });
    }

    document.addEventListener('click', function (e) {
      var pvTrigger = e.target.closest('[data-preview-project]');
      if (pvTrigger) {
        e.preventDefault();
        var id = pvTrigger.getAttribute('data-preview-project');
        var proj = D.projects.find(function (p) { return p.id === id; });
        if (!proj) return;
        var modal = $('#pv-modal');
        $('#pv-title', modal).textContent = proj.name;
        $('#pv-ext', modal).href = proj.liveUrl;
        $('#pv-build', modal).href = waUrl('Hello Aether Timi, I viewed "' + proj.name + '" on your portfolio and would like to start a similar website project.');
        var loader = $('#pv-loader', modal);
        var loaderNote = $('#pv-loader-note', modal);
        if (loader) {
          loader.hidden = false;
          if (loaderNote) loaderNote.textContent = 'Connecting to the live project deployment…';
          clearTimeout(modal._slowTimer);
          modal._slowTimer = setTimeout(function () {
            if (loader && !loader.hidden && loaderNote) {
              loaderNote.textContent = 'Taking a moment on this network — you can also click "Open live site ↗" above.';
            }
          }, 4500);
        }
        $('#pv-iframe', modal).src = proj.liveUrl;
        if (proj.imageType === 'mobile') {
          $('#pv-phone', modal).click();
        } else {
          $('#pv-desk', modal).click();
        }
        openModal(modal);
        return;
      }

      if (e.target.closest('[data-open-editions]')) {
        e.preventDefault();
        openModal($('#editions-modal'));
      }
    });
  }

  /* ========================================================================
     5. HOMEPAGE HERO SHOWCASE ROTATOR (with explicit Pause button)
     ======================================================================== */
  function initHeroShowcase() {
    var root = $('#hero-showcase');
    if (!root) return;
    var slides = $$('.hs-slide', root);
    var tabs = $$('.hs-tab', root);
    var nameEl = $('#hs-name', root);
    var catEl = $('#hs-cat', root);
    var previewBtn = $('#hs-preview-btn', root);
    var pauseBtn = $('#hs-pause', root);
    if (!slides.length) return;

    var cur = 0;
    var paused = reduceMotion;
    var timer = null;

    function show(idx) {
      cur = (idx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === cur); });
      tabs.forEach(function (t, i) {
        t.classList.toggle('active', i === cur);
        t.setAttribute('aria-selected', i === cur ? 'true' : 'false');
      });
      var proj = D.projects[cur];
      if (proj) {
        if (nameEl) nameEl.textContent = proj.name;
        if (catEl) catEl.textContent = proj.num + ' · ' + proj.category;
        if (previewBtn) previewBtn.setAttribute('data-preview-project', proj.id);
      }
    }

    function schedule() {
      clearTimeout(timer);
      if (paused) return;
      timer = setTimeout(function () { show(cur + 1); schedule(); }, 5200);
    }

    function updatePauseUI() {
      if (!pauseBtn) return;
      pauseBtn.textContent = paused ? '▶' : '❚❚';
      pauseBtn.setAttribute('aria-label', paused ? 'Resume project slideshow' : 'Pause project slideshow');
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        paused = true;
        clearTimeout(timer);
        updatePauseUI();
        show(i);
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        paused = !paused;
        updatePauseUI();
        if (paused) clearTimeout(timer);
        else schedule();
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearTimeout(timer);
      else if (!paused) schedule();
    });

    show(0);
    updatePauseUI();
    schedule();
  }

  /* ========================================================================
     6. BEFORE / AFTER COMPARISON SLIDER (Accessible + Mobile Segmented Mode)
     ======================================================================== */
  function initBeforeAfter() {
    var stage = $('#ba-stage');
    var range = $('#ba-range');
    if (!stage || !range) return;
    function update() {
      stage.style.setProperty('--pos', range.value + '%');
      range.setAttribute('aria-valuetext', range.value + '% generic template, ' + (100 - range.value) + '% Aether Timi studio');
    }
    range.addEventListener('input', update);
    update();

    var mobBtns = $$('[data-ba-view]');
    mobBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-ba-view');
        stage.setAttribute('data-mob-view', view);
        mobBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
  }

  /* ========================================================================
     6B. STICKY IN-PAGE SUBNAV SPY (/services)
     ======================================================================== */
  function initSubnavSpy() {
    var nav = $('#services-subnav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = $$('a[href^="#"]', nav);
    var targets = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ========================================================================
     7. WORK PAGE CATEGORY FILTER (/work)
     ======================================================================== */
  function initWorkFilter() {
    var bar = $('#work-filters');
    if (!bar) return;
    var pills = $$('.filter-pill', bar);
    var cards = $$('[data-case-cat]');
    var countEl = $('#work-count');
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var cat = pill.getAttribute('data-filter');
        pills.forEach(function (p) {
          var on = p === pill;
          p.classList.toggle('active', on);
          p.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var shown = 0;
        cards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-case-cat') === cat;
          card.hidden = !match;
          if (match) {
            shown++;
            card.classList.add('in');
          }
        });
        if (countEl) {
          countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' studio projects';
        }
      });
    });
  }

  /* ========================================================================
     8. INTERACTIVE USD SCOPE ESTIMATOR (/services)
     ======================================================================== */
  function initEstimator() {
    var root = $('#estimator');
    if (!root) return;
    var svcPills = $$('[data-est-svc]', root);
    var tierPills = $$('[data-est-tier]', root);
    var totalEl = $('#est-total', root);
    var depEl = $('#est-dep', root);
    var balEl = $('#est-bal', root);
    var waBtn = $('#est-wa', root);
    var contactBtn = $('#est-contact', root);

    var selSvc = { name: 'Business Website', usd: 150 };
    var selTier = { name: 'Professional', mult: 1.65 };

    function fmt(n) { return '$' + n.toLocaleString('en-US') + ' USD'; }

    function calc() {
      var total = Math.max(150, Math.round((selSvc.usd * selTier.mult) / 10) * 10);
      var dep = Math.round(total * 0.6);
      var bal = total - dep;
      if (totalEl) totalEl.textContent = fmt(total);
      if (depEl) depEl.textContent = fmt(dep);
      if (balEl) balEl.textContent = fmt(bal);
      var msg =
        'Hello Aether Timi, I used your USD Scope Estimator:\n' +
        'Category: ' + selSvc.name + '\n' +
        'Package Level: ' + selTier.name + '\n' +
        'Estimated Investment: ' + fmt(total) + '\n' +
        '60% Upfront Deposit: ' + fmt(dep) + '\n' +
        '40% Before Handover: ' + fmt(bal) + '\n' +
        'Standard Delivery: 7 Days';
      if (waBtn) waBtn.href = waUrl(msg);
      if (contactBtn) {
        contactBtn.href = '/contact?service=' + encodeURIComponent(selSvc.name) + '&estimate=' + encodeURIComponent(fmt(total) + ' (' + selTier.name + ')');
      }
    }

    svcPills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        svcPills.forEach(function (b) { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        selSvc = { name: btn.getAttribute('data-est-svc'), usd: parseInt(btn.getAttribute('data-usd'), 10) || 150 };
        calc();
      });
    });

    tierPills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tierPills.forEach(function (b) { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        selTier = { name: btn.getAttribute('data-est-tier'), mult: parseFloat(btn.getAttribute('data-mult')) || 1 };
        calc();
      });
    });

    calc();
  }

  /* ========================================================================
     9. UPGRADED CONDITIONAL PROJECT QUESTIONNAIRE (/contact)
     Auto-advance · Progress · Conditional Category Step · Validation · Summary
     ======================================================================== */
  var CONDITIONAL_QUESTIONS = {
    'Business Websites': {
      title: 'What is the primary goal of your business website?',
      sub: 'Helps us shape the page architecture and calls to action.',
      options: [
        'Establish brand authority & credibility',
        'Generate qualified client enquiries',
        'Launch a focused product or service landing page',
        'Personal brand / founder portfolio'
      ]
    },
    'E-commerce & WhatsApp Stores': {
      title: 'Roughly how many products or services will you feature?',
      sub: 'So we structure browsing and WhatsApp ordering cleanly.',
      options: [
        'Focused catalogue (up to 15 items)',
        'Growing storefront (15–40 items)',
        'Service menu with direct WhatsApp booking',
        'Large or custom catalogue (40+ items)'
      ]
    },
    'Event & Celebration Websites': {
      title: 'What kind of occasion are you planning?',
      sub: 'We tailor the atmosphere, RSVP, and sharing flow to fit.',
      options: [
        'Birthday or milestone celebration',
        'Wedding website & digital invitation',
        'Concert, festival, or nightlife event',
        'Conference, workshop, or private gathering'
      ]
    },
    'Digital Experiences': {
      title: 'Which custom experience are you looking to build?',
      sub: 'Helps us estimate interaction depth and milestones.',
      options: [
        'Shortlet or hospitality booking website',
        'Interactive brand campaign or microsite',
        'Custom booking or client onboarding interface',
        'Bespoke creative concept (open to studio direction)'
      ]
    }
  };

  function initQuestionnaire() {
    var root = $('#project-quiz');
    if (!root) return;

    var steps = $$('.quiz-step', root);
    var countEl = $('#qz-count', root);
    var barEl = $('#qz-bar', root);
    var errEl = $('#qz-err', root);
    var backBtn = $('#qz-back', root);
    var nextBtn = $('#qz-next', root);
    var stepsWrap = $('#qz-steps-wrap', root);
    var resultWrap = $('#qz-result', root);
    var summaryGrid = $('#qz-summary-grid', root);
    var waBtn = $('#qz-wa', root);
    var useBtn = $('#qz-use', root);
    var restartBtn = $('#qz-restart', root);
    var condLegend = $('#qz-cond-legend', root);
    var condSub = $('#qz-cond-sub', root);
    var condOpts = $('#qz-cond-opts', root);

    var cur = 0;
    var total = steps.length; // 5 steps
    var keyboardNav = false;
    var advanceTimer = null;

    root.addEventListener('keydown', function (e) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) !== -1) keyboardNav = true;
    });
    root.addEventListener('pointerdown', function () { keyboardNav = false; });

    function getRadio(name) {
      var el = $('input[name="' + name + '"]:checked', root);
      return el ? el.value : '';
    }

    function populateConditional(category) {
      var cfg = CONDITIONAL_QUESTIONS[category] || CONDITIONAL_QUESTIONS['Business Websites'];
      if (condLegend) condLegend.textContent = cfg.title;
      if (condSub) condSub.textContent = cfg.sub;
      if (condOpts) {
        condOpts.innerHTML = cfg.options.map(function (opt) {
          return '<label class="qz-opt"><input type="radio" name="qz_detail" value="' + opt.replace(/"/g, '&quot;') + '"><span>' + opt + '</span></label>';
        }).join('');
      }
    }

    function showStep(idx) {
      cur = Math.max(0, Math.min(total - 1, idx));
      steps.forEach(function (s, i) { s.hidden = i !== cur; });
      if (countEl) countEl.textContent = 'Step ' + (cur + 1) + ' of ' + total;
      if (barEl) barEl.style.width = (((cur + 1) / total) * 100) + '%';
      if (backBtn) backBtn.hidden = cur === 0;
      if (nextBtn) nextBtn.textContent = cur === total - 1 ? 'Review Project Brief →' : 'Continue →';
      if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
    }

    function validateCurrent() {
      var step = steps[cur];
      var requiredName = step.getAttribute('data-required-radio');
      if (requiredName && !getRadio(requiredName)) {
        if (errEl) {
          errEl.textContent = 'Please select an option to continue.';
          errEl.hidden = false;
        }
        return false;
      }
      if (cur === total - 1) {
        var nameInput = $('#qz-client-name', root);
        if (nameInput && !nameInput.value.trim()) {
          if (errEl) {
            errEl.textContent = 'Please enter your name or brand so we can address your brief properly.';
            errEl.hidden = false;
          }
          nameInput.focus();
          return false;
        }
      }
      return true;
    }

    function buildBrief() {
      var category = getRadio('qz_cat');
      var detail = getRadio('qz_detail');
      var pkg = getRadio('qz_pkg');
      var timeline = getRadio('qz_tl');
      var clientName = ($('#qz-client-name', root) && $('#qz-client-name', root).value.trim()) || '';
      var notes = ($('#qz-notes', root) && $('#qz-notes', root).value.trim()) || '';

      var rows = [
        { k: 'Client / Brand', v: clientName },
        { k: 'Service Category', v: category },
        { k: 'Project Focus', v: detail },
        { k: 'Target Package (USD)', v: pkg },
        { k: 'Target Timeline', v: timeline },
        { k: 'Commercial Terms', v: '7-day standard delivery · 60% upfront deposit / 40% before handover · USD' }
      ];
      if (notes) rows.push({ k: 'Additional Notes', v: notes });

      var text = 'Hello Aether Timi, here is my project brief:\n' +
        rows.map(function (r) { return '• ' + r.k + ': ' + r.v; }).join('\n');

      return { rows: rows, text: text, category: category, pkg: pkg, clientName: clientName };
    }

    function showSummary() {
      var brief = buildBrief();
      if (summaryGrid) {
        summaryGrid.innerHTML = '';
        brief.rows.forEach(function (r) {
          var div = document.createElement('div');
          div.className = 'quiz-summary-item';
          var sp = document.createElement('span');
          sp.textContent = r.k;
          var st = document.createElement('strong');
          st.textContent = r.v;
          div.appendChild(sp);
          div.appendChild(st);
          summaryGrid.appendChild(div);
        });
      }
      if (waBtn) waBtn.href = waUrl(brief.text);
      if (stepsWrap) stepsWrap.hidden = true;
      if (resultWrap) resultWrap.hidden = false;
      if (barEl) barEl.style.width = '100%';
      if (countEl) countEl.textContent = 'Brief Ready';
      resultWrap.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    }

    root.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || target.type !== 'radio') return;
      if (target.name === 'qz_cat') {
        populateConditional(target.value);
      }
      if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
      if (keyboardNav) return;
      clearTimeout(advanceTimer);
      advanceTimer = setTimeout(function () {
        if (cur < total - 1) showStep(cur + 1);
      }, 280);
    });

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        if (cur > 0) showStep(cur - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!validateCurrent()) return;
        if (cur < total - 1) showStep(cur + 1);
        else showSummary();
      });
    }

    if (useBtn) {
      useBtn.addEventListener('click', function () {
        var brief = buildBrief();
        var fName = $('#f-name');
        var fSvc = $('#f-service');
        var fPkg = $('#f-pkg');
        var fMsg = $('#f-msg');
        if (fName && brief.clientName) fName.value = brief.clientName;
        if (fSvc && brief.category) fSvc.value = brief.category;
        if (fPkg && brief.pkg) {
          Array.prototype.forEach.call(fPkg.options, function (opt) {
            if (opt.value.indexOf(brief.pkg.split(' ')[0]) !== -1) fPkg.value = opt.value;
          });
        }
        if (fMsg) fMsg.value = brief.text;
        var st = $('#form-status');
        if (st) { st.textContent = ''; st.className = 'form-msg'; }
        var form = $('#project-form');
        if (form) {
          form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          var fEmail = $('#f-email');
          if (fEmail) fEmail.focus();
        }
      });
    }

    var copyBtn = $('#qz-copy', root);
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var brief = buildBrief();
        var orig = copyBtn.textContent;
        function done() {
          copyBtn.textContent = 'Copied Brief ✓';
          setTimeout(function () { copyBtn.textContent = orig; }, 2200);
        }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = brief.text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(brief.text).then(done, fallback);
        } else {
          fallback();
        }
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        $$('input[type="radio"]', root).forEach(function (i) { i.checked = false; });
        var n = $('#qz-client-name', root); if (n) n.value = '';
        var nt = $('#qz-notes', root); if (nt) nt.value = '';
        if (resultWrap) resultWrap.hidden = true;
        if (stepsWrap) stepsWrap.hidden = false;
        showStep(0);
      });
    }

    // Support URL pre-fill from /services estimator or service CTAs + visible carry-over banner
    var params = new URLSearchParams(window.location.search);
    var preSvc = params.get('service');
    var preEst = params.get('estimate');
    if (preSvc || preEst) {
      var fSvc = $('#f-service');
      var fPkg = $('#f-pkg');
      var fMsg = $('#f-msg');
      if (fSvc && preSvc) {
        Array.prototype.forEach.call(fSvc.options, function (opt) {
          if (opt.value.toLowerCase().indexOf(preSvc.toLowerCase().split(' ')[0]) !== -1) fSvc.value = opt.value;
        });
      }
      if (fPkg && preEst) {
        var estLower = preEst.toLowerCase();
        var matchKey = estLower.indexOf('signature') !== -1 ? 'signature'
          : (estLower.indexOf('essential') !== -1 ? 'essential'
          : (estLower.indexOf('professional') !== -1 ? 'professional' : ''));
        if (matchKey) {
          Array.prototype.forEach.call(fPkg.options, function (opt) {
            if (opt.value.toLowerCase().indexOf(matchKey) !== -1) fPkg.value = opt.value;
          });
        }
      }
      if (fMsg && preEst) {
        fMsg.value = 'Estimated Scope from Services page: ' + (preSvc || 'Website Project') + ' — ' + preEst + ' (Standard 7-day delivery, 60% upfront deposit / 40% before handover).';
      }
      // Also pre-select Step 1 category in the Guided Project Brief if it matches
      if (preSvc) {
        var firstWord = preSvc.toLowerCase().split(' ')[0];
        $$('input[name="qz_cat"]', root).forEach(function (radio) {
          if (radio.value.toLowerCase().indexOf(firstWord) !== -1) {
            radio.checked = true;
            populateConditional(radio.value);
          }
        });
      }
      // Show visible Scope Carry-Over banner at top of /contact
      var banner = $('#carryover-banner');
      var bannerTxt = $('#carryover-text');
      if (banner && bannerTxt) {
        bannerTxt.textContent = (preSvc ? preSvc : 'Website Project') + (preEst ? ' · ' + preEst : '') + ' — pre-filled in your enquiry form below.';
        banner.hidden = false;
      }
    }

    showStep(0);
  }

  /* ========================================================================
     10. DIRECT ENQUIRY FORM (WhatsApp + Hardened Formspree Email + Fallbacks)
     ======================================================================== */
  function copyText(text, onDone) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); if (onDone) onDone(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { if (onDone) onDone(); }, fallback);
    } else {
      fallback();
    }
  }

  function initCopyEmail() {
    $$('[data-copy-email]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var addr = btn.getAttribute('data-copy-email') || D.studio.email;
        var orig = btn.textContent;
        copyText(addr, function () {
          btn.textContent = 'Copied ✓';
          setTimeout(function () { btn.textContent = orig; }, 2200);
        });
      });
    });
  }

  function initEnquiryForm() {
    initCopyEmail();
    var form = $('#project-form');
    if (!form) return;
    var statusEl = $('#form-status');
    var emailBtn = $('#send-email');

    function collect(requireEmail) {
      var nameEl = $('#f-name');
      var emailEl = $('#f-email');
      var msgEl = $('#f-msg');
      var name = (nameEl.value || '').trim();
      var email = (emailEl.value || '').trim();
      var service = $('#f-service').value;
      var pkg = $('#f-pkg').value;
      var msg = (msgEl.value || '').trim();

      if (!name) return { ok: false, err: 'Please enter your name.', focus: nameEl };
      if (requireEmail && (!email || !emailEl.checkValidity())) {
        return { ok: false, err: 'Please enter a valid email address so we can reply.', focus: emailEl };
      }
      if (!msg) return { ok: false, err: 'Please share a brief overview of your project.', focus: msgEl };

      var body =
        'Hello Aether Timi, I would like to start a project:\n' +
        'Name: ' + name + '\n' +
        (email ? 'Email: ' + email + '\n' : '') +
        'Service: ' + service + '\n' +
        'Package: ' + pkg + '\n' +
        'Project Details: ' + msg;

      return { ok: true, name: name, email: email, service: service, pkg: pkg, msg: msg, body: body };
    }

    function setStatus(text, type) {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.className = 'form-msg ' + (type || '');
    }

    function setEmailFallbackStatus(reason, res, subject) {
      if (!statusEl) return;
      statusEl.textContent = '';
      statusEl.className = 'form-msg err';
      var prefix = reason ? ('Could not send directly (' + reason + '). ') : 'Could not send directly right now. ';
      statusEl.appendChild(document.createTextNode(prefix));

      var gmailLink = document.createElement('a');
      gmailLink.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(D.studio.email) + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(res.body);
      gmailLink.target = '_blank';
      gmailLink.rel = 'noopener';
      gmailLink.textContent = 'Open in Gmail ↗';
      statusEl.appendChild(gmailLink);

      statusEl.appendChild(document.createTextNode(' · '));

      var mailtoLink = document.createElement('a');
      mailtoLink.href = 'mailto:' + D.studio.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(res.body);
      mailtoLink.textContent = 'Open Mail App';
      statusEl.appendChild(mailtoLink);

      statusEl.appendChild(document.createTextNode(' · or use Send on WhatsApp.'));
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = collect(false);
      if (!res.ok) {
        setStatus(res.err, 'err');
        if (res.focus) res.focus.focus();
        return;
      }
      setStatus('Opening WhatsApp with your prepared project enquiry…', 'ok');
      window.open(waUrl(res.body), '_blank', 'noopener');
    });

    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        var res = collect(true);
        if (!res.ok) {
          setStatus(res.err, 'err');
          if (res.focus) res.focus.focus();
          return;
        }
        emailBtn.disabled = true;
        emailBtn.textContent = 'Sending…';
        setStatus('Sending your enquiry to Aether Timi…', '');

        var subject = 'Project Enquiry: ' + res.service + ' (' + res.pkg + ')';
        var data = new FormData();
        data.append('name', res.name);
        data.append('email', res.email);
        data.append('_replyto', res.email);
        data.append('service', res.service);
        data.append('package', res.pkg);
        data.append('message', res.msg);
        data.append('_subject', subject);

        fetch(D.studio.formspree, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        })
          .then(function (r) {
            return r.json().catch(function () { return null; }).then(function (json) {
              if (!r.ok) {
                var detail = '';
                if (json && Array.isArray(json.errors) && json.errors.length && json.errors[0].message) {
                  detail = json.errors[0].message;
                } else if (json && json.error) {
                  detail = json.error;
                } else {
                  detail = 'HTTP ' + r.status;
                }
                throw new Error(detail);
              }
              form.reset();
              setStatus('Thank you — your project enquiry has been sent. Timi will reply to ' + res.email + ' personally.', 'ok');
            });
          })
          .catch(function (err) {
            var reason = err && err.message && err.message !== 'Failed to fetch' ? err.message : '';
            setEmailFallbackStatus(reason, res, subject);
          })
          .finally(function () {
            emailBtn.disabled = false;
            emailBtn.textContent = 'Send via Email';
          });
      });
    }
  }

  /* ========================================================================
     11. YEAR STAMP & BOOT
     ======================================================================== */
  function boot() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    var resetBtn = $('#edition-reset-pill');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () { applyEdition('classic'); });
    }
    initTheme();
    initNav();
    initScroll();
    mountModals();
    initHeroShowcase();
    initBeforeAfter();
    initSubnavSpy();
    initWorkFilter();
    initEstimator();
    initQuestionnaire();
    initEnquiryForm();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
