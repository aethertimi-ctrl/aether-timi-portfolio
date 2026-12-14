(function () {
  'use strict';

  var EDITIONS = [
    { id: 'classic',    name: 'Classic',    href: '/?edition=classic', vibe: 'Warm editorial · 11 languages', colors: ['#17130F', '#EDA67F', '#F6EFE4'] },
    { id: 'bento',      name: 'Bento',      href: '/bento',            vibe: 'Industrial modular grid',       colors: ['#F5F5F7', '#111113', '#FFFFFF'] },
    { id: 'atelier',    name: 'Atelier',    href: '/atelier',          vibe: 'Quiet luxury · high fashion',   colors: ['#0E0D0C', '#C5A572', '#EAE4D8'] },
    { id: 'swiss',      name: 'Swiss',      href: '/swiss',            vibe: '12-col typographic grid',       colors: ['#F8F8F6', '#E63946', '#111111'] },
    { id: 'sketchbook', name: 'Sketchbook', href: '/sketchbook',       vibe: 'Hand-drawn · taped photos',     colors: ['#FAF6EE', '#FFE066', '#23201C'] },
    { id: 'blueprint',  name: 'Blueprint',  href: '/blueprint',        vibe: 'Architectural drafting grid',   colors: ['#0D367B', '#FFD166', '#F4F8FF'] },
    { id: 'terminal',   name: 'Terminal',   href: '/terminal',         vibe: 'Developer CLI · HUD',           colors: ['#0A0A0C', '#4ADE80', '#F59E0B'] },
    { id: 'brutalist',  name: 'Brutalist',  href: '/brutalist',        vibe: 'Raw neo-brutalist blocks',      colors: ['#F4F4F0', '#FFDE00', '#FF5C00'] },
    { id: 'clay',       name: 'Clay',       href: '/clay',             vibe: 'Soft 3D claymorphism',          colors: ['#FFF5FA', '#FF8FB8', '#7C5CFF'] },
    { id: 'comic',      name: 'Comic',      href: '/comic',            vibe: 'Pop-art comic book',            colors: ['#F4ECD8', '#E63946', '#FFDE00'] }
  ];

  function currentEdition() {
    var p = (location.pathname || '/').replace(/\/+$/, '').replace(/\.html$/, '');
    var slug = p === '' || p === '/' || p === '/index' ? 'classic' : p.slice(1);
    for (var i = 0; i < EDITIONS.length; i++) {
      if (EDITIONS[i].id === slug) return slug;
    }
    return 'classic';
  }

  /* 1. Visual Editions Drawer (accessible across all 10 editions) */
  function mountEditionsDrawer() {
    if (document.getElementById('ae-ed-fab')) return;
    var cur = currentEdition();

    var css = [
      '#ae-ed-fab{position:fixed;left:16px;bottom:16px;z-index:900;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px!important;border:1px solid rgba(255,255,255,.18);background:rgba(17,17,19,.9);color:#F8F8F6;font:600 12px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .2s ease,background .2s ease}',
      '#ae-ed-fab:hover{transform:translateY(-2px);background:#111113}',
      '#ae-ed-fab:focus-visible{outline:2px solid #EDA67F;outline-offset:3px}',
      '#ae-ed-fab .ae-dots{display:inline-flex;gap:3px}',
      '#ae-ed-fab .ae-dots i{width:7px;height:7px;border-radius:50%!important;display:block}',
      '#ae-ed-modal[hidden]{display:none}',
      '#ae-ed-modal{position:fixed;inset:0;z-index:1000;background:rgba(10,10,12,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px}',
      '.ae-ed-panel{width:min(680px,100%);max-height:86vh;overflow:auto;background:#161412;color:#F5EFE6;border:1px solid rgba(245,239,230,.14);border-radius:20px!important;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,.45);font-family:system-ui,-apple-system,sans-serif}',
      '.ae-ed-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}',
      '.ae-ed-head h2{margin:0;font:700 18px/1.2 system-ui,-apple-system,sans-serif;color:#F5EFE6;letter-spacing:-.02em;text-transform:none}',
      '.ae-ed-close{width:34px;height:34px;border-radius:50%!important;border:1px solid rgba(245,239,230,.2);background:transparent;color:#F5EFE6;font:600 18px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center}',
      '.ae-ed-close:hover{background:rgba(245,239,230,.1)}',
      '.ae-ed-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
      '@media(max-width:560px){.ae-ed-grid{grid-template-columns:1fr}}',
      '.ae-ed-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:14px!important;background:rgba(255,255,255,.04);border:1px solid rgba(245,239,230,.1);color:#F5EFE6;text-decoration:none;transition:border-color .18s ease,background .18s ease,transform .18s ease}',
      '.ae-ed-card:hover{background:rgba(255,255,255,.09);border-color:rgba(237,166,127,.5);transform:translateY(-1px)}',
      '.ae-ed-card[aria-current="page"]{background:rgba(237,166,127,.14);border-color:#EDA67F}',
      '.ae-ed-name{display:block;font:700 14px/1.2 system-ui,sans-serif;color:#F5EFE6}',
      '.ae-ed-vibe{display:block;font:400 12px/1.3 system-ui,sans-serif;color:#B5ABA0;margin-top:2px}',
      '.ae-ed-sw{display:flex;gap:4px;flex:none}',
      '.ae-ed-sw span{width:14px;height:14px;border-radius:50%!important;border:1px solid rgba(255,255,255,.25)}',
      '.ae-form-status{margin-top:8px;font-size:13px;font-weight:600;line-height:1.45}',
      '.ae-form-status.ok{color:#15803D}',
      '.ae-form-status.bad{color:#B91C1C}'
    ].join('');

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var curMeta = EDITIONS.filter(function (e) { return e.id === cur; })[0] || EDITIONS[0];

    var fab = document.createElement('button');
    fab.id = 'ae-ed-fab';
    fab.type = 'button';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = '<span class="ae-dots" aria-hidden="true">' +
      curMeta.colors.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') +
      '</span><span>Editions (10)</span>';
    document.body.appendChild(fab);

    var modal = document.createElement('div');
    modal.id = 'ae-ed-modal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Choose a portfolio edition');

    var cardsHtml = EDITIONS.map(function (ed) {
      var active = ed.id === cur ? ' aria-current="page"' : '';
      var sw = ed.colors.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join('');
      return '<a class="ae-ed-card" href="' + ed.href + '" data-edition="' + ed.id + '"' + active + '>' +
        '<span><span class="ae-ed-name">' + ed.name + (ed.id === cur ? ' · Active' : '') + '</span>' +
        '<span class="ae-ed-vibe">' + ed.vibe + '</span></span>' +
        '<span class="ae-ed-sw" aria-hidden="true">' + sw + '</span></a>';
    }).join('');

    modal.innerHTML = '<div class="ae-ed-panel">' +
      '<div class="ae-ed-head"><h2>Choose an Edition (10 Styles)</h2>' +
      '<button class="ae-ed-close" type="button" aria-label="Close editions menu">&times;</button></div>' +
      '<div class="ae-ed-grid">' + cardsHtml + '</div></div>';
    document.body.appendChild(modal);

    var closeBtn = modal.querySelector('.ae-ed-close');
    function openModal() {
      modal.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }
    function closeModal() {
      modal.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      fab.focus();
    }

    fab.addEventListener('click', openModal);
    document.addEventListener('click', function (e) {
      var trig = e.target && e.target.closest && e.target.closest('[data-open-editions]');
      if (trig) { e.preventDefault(); openModal(); }
    });
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (!modal.hidden && e.key === 'Escape') { e.preventDefault(); closeModal(); }
    });
  }

  /* 2. Upgrade alternate-edition contact forms (#f) with Formspree email submission */
  function upgradeContactForm() {
    var form = document.getElementById('f');
    var mailBtn = document.getElementById('f-mail');
    if (!form || !mailBtn || document.getElementById('f-email')) return;

    var msgEl = document.getElementById('f-msg');
    var msgLabel = msgEl && msgEl.closest ? msgEl.closest('label') : null;
    if (!msgLabel) return;

    var emailWrap = document.createElement('label');
    emailWrap.id = 'f-email-wrap';
    emailWrap.innerHTML = 'Your email (for email reply)<input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@example.com">';
    msgLabel.parentNode.insertBefore(emailWrap, msgLabel);

    var statusEl = document.createElement('div');
    statusEl.id = 'f-status';
    statusEl.className = 'ae-form-status';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    form.appendChild(statusEl);

    /* Replace mail link with Formspree-backed click handler (with mailto fallback) */
    var clone = mailBtn.cloneNode(true);
    mailBtn.parentNode.replaceChild(clone, mailBtn);

    clone.addEventListener('click', function (e) {
      e.preventDefault();
      var name = (document.getElementById('f-name').value || '').trim();
      var need = (document.getElementById('f-need').value || '').trim();
      var pkg = (document.getElementById('f-pkg').value || '').trim();
      var msg = (document.getElementById('f-msg').value || '').trim();
      var emailInput = document.getElementById('f-email');
      var email = (emailInput.value || '').trim();
      var errEl = document.getElementById('f-err');

      statusEl.textContent = '';
      statusEl.className = 'ae-form-status';

      if (!name || !msg) {
        if (errEl) errEl.textContent = 'Please add your name and a short note before sending.';
        return;
      }
      if (!email || !emailInput.checkValidity()) {
        if (errEl) errEl.textContent = 'Please enter a valid email address so we can reply.';
        emailInput.focus();
        return;
      }
      if (errEl) errEl.textContent = '';

      var origText = clone.textContent;
      clone.textContent = 'Sending...';
      clone.setAttribute('aria-disabled', 'true');

      var payload = new FormData();
      payload.append('name', name);
      payload.append('email', email);
      payload.append('service', need);
      payload.append('package', pkg || 'Not specified');
      payload.append('message', msg);
      payload.append('_subject', 'Project Enquiry (' + currentEdition() + '): ' + need);

      fetch('https://formspree.io/f/moedbbyq', {
        method: 'POST',
        body: payload,
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        statusEl.textContent = 'Message sent! We will reply to ' + email + ' soon.';
        statusEl.className = 'ae-form-status ok';
      }).catch(function () {
        var text = 'Hi Aether Timi, my name is ' + name + '.\nI need: ' + need + (pkg ? '\nPackage: ' + pkg : '') + '\n\n' + msg;
        var fallbackUrl = 'mailto:aethertimi@gmail.com?subject=' + encodeURIComponent('Project Enquiry - Aether Timi') + '&body=' + encodeURIComponent(text);
        statusEl.innerHTML = 'Could not send directly. <a href="' + fallbackUrl + '" style="text-decoration:underline">Open in your email app instead</a>.';
        statusEl.className = 'ae-form-status bad';
      }).then(function () {
        clone.textContent = origText;
        clone.removeAttribute('aria-disabled');
      });
    });
  }

  /* 3. Persist edition selection */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('[data-edition]');
    if (a) {
      try { localStorage.setItem('aether-edition', a.getAttribute('data-edition')); } catch (x) {}
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { mountEditionsDrawer(); upgradeContactForm(); });
  } else {
    mountEditionsDrawer();
    upgradeContactForm();
  }
})();
