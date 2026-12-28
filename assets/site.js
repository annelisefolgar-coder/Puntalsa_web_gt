/* Puntalsa · interacción compartida del sitio (sin dependencias) */
(function () {
  var WA = '50266446325';
  function wa(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  /* ---------- Menú de productos (escritorio) ---------- */
  var small = window.matchMedia('(max-width: 980px)');
  document.querySelectorAll('.prod-wrap').forEach(function (wrap) {
    var menu = wrap.querySelector('.prod-menu');
    var link = wrap.querySelector('a');
    if (!menu) return;
    var t, pickT, touch = false, wasOpen = false;
    function open() { clearTimeout(t); menu.hidden = false; }
    function close() { clearTimeout(t); t = setTimeout(function () { menu.hidden = true; }, 220); }
    function isMouse(e) { return e.pointerType === 'mouse'; }
    wrap.addEventListener('pointerenter', function (e) { if (isMouse(e)) open(); });
    wrap.addEventListener('pointerleave', function (e) { if (isMouse(e)) close(); });
    wrap.addEventListener('focusin', open);
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) close(); });
    // Con el dedo no hay "pasar por encima": el toque abre o cierra la lista en vez de navegar.
    link.addEventListener('pointerdown', function (e) { touch = !isMouse(e); wasOpen = !menu.hidden; });
    link.addEventListener('click', function (e) {
      if (small.matches || !touch) return;
      e.preventDefault();
      touch = false;
      if (wasOpen) { clearTimeout(t); menu.hidden = true; } else open();
    });
    document.addEventListener('pointerdown', function (e) { if (!wrap.contains(e.target)) menu.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.hidden = true; });
    function pick(k) {
      clearTimeout(pickT);
      menu.querySelectorAll('.pm-cat').forEach(function (c) { c.classList.toggle('is-on', c.dataset.cat === k); });
      menu.querySelectorAll('.pm-list').forEach(function (l) { l.hidden = l.dataset.list !== k; });
    }
    menu.querySelectorAll('.pm-cat').forEach(function (c) {
      c.tabIndex = 0;
      c.setAttribute('role', 'button');
      // Pequeña espera: cruzar en diagonal hacia los productos no cambia de categoría.
      c.addEventListener('pointerenter', function (e) { if (isMouse(e)) { clearTimeout(pickT); pickT = setTimeout(function () { pick(c.dataset.cat); }, 110); } });
      c.addEventListener('pointerleave', function () { clearTimeout(pickT); });
      c.addEventListener('focus', function () { pick(c.dataset.cat); });
      c.addEventListener('click', function () { pick(c.dataset.cat); });
    });
  });

  /* ---------- Menú móvil ---------- */
  var header = document.querySelector('header');
  if (header) {
    var row = header.firstElementChild;
    var nav = header.querySelector('nav');
    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="i-open" d="M4 7h16M4 12h16M4 17h16"/><path class="i-close" d="M6 6l12 12M18 6L6 18"/></svg>';
    row.appendChild(btn);

    // Lista de productos para el dedo: todos a la vista, agrupados por categoría (sale del menú de escritorio).
    var wrap = nav.querySelector('.prod-wrap'), prodLink = wrap && wrap.querySelector('a'), list;
    if (wrap) {
      list = document.createElement('div');
      list.className = 'm-prods';
      list.id = 'm-prods';
      list.hidden = true;
      wrap.querySelectorAll('.pm-cat').forEach(function (c) {
        var h = document.createElement('div');
        h.className = 'm-cat';
        h.textContent = c.firstElementChild.textContent;
        list.appendChild(h);
        wrap.querySelectorAll('.pm-list[data-list="' + c.dataset.cat + '"] a').forEach(function (a) {
          var n = document.createElement('a');
          n.href = a.getAttribute('href');
          n.className = 'm-item';
          n.textContent = a.textContent.trim();
          if (n.pathname === location.pathname) n.setAttribute('aria-current', 'page');
          list.appendChild(n);
        });
      });
      wrap.appendChild(list);
      prodLink.addEventListener('click', function (e) {
        if (!small.matches) return;
        e.preventDefault();
        setProds(list.hidden);
      });
    }
    function setProds(on) {
      if (!list) return;
      list.hidden = !on;
      wrap.classList.toggle('is-open', on);
      if (small.matches) prodLink.setAttribute('aria-expanded', on ? 'true' : 'false');
      else prodLink.removeAttribute('aria-expanded');
    }
    var cat = document.createElement('a');
    cat.className = 'm-only';
    cat.href = '#catalogo';
    cat.setAttribute('data-open-cat', '');
    cat.textContent = 'Catálogo PDF';
    nav.appendChild(cat);

    var setNav = function (on) {
      header.classList.toggle('nav-open', on);
      document.documentElement.classList.toggle('nav-lock', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú');
      if (on) { nav.style.maxHeight = (window.innerHeight - row.getBoundingClientRect().bottom) + 'px'; nav.scrollTop = 0; }
      else { nav.style.maxHeight = ''; setProds(false); }
    };
    setNav(false);
    btn.addEventListener('click', function () { setNav(!header.classList.contains('nav-open')); });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a && a !== prodLink && small.matches) setNav(false);
    });
    document.addEventListener('click', function (e) { if (header.classList.contains('nav-open') && !header.contains(e.target)) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('nav-open')) { setNav(false); btn.focus(); } });
    window.addEventListener('resize', function () {
      if (!header.classList.contains('nav-open')) return;
      if (!small.matches) setNav(false);
      else nav.style.maxHeight = (window.innerHeight - row.getBoundingClientRect().bottom) + 'px';
    });
  }

  /* ---------- Formularios en el teléfono ---------- */
  // Autocompletar del teléfono, y ocultar el botón flotante de WhatsApp mientras se escribe.
  var AUTO = { 'Nombre': 'given-name', 'Apellidos': 'family-name', 'correo@empresa.com': 'email', '5555 5555': 'tel' };
  document.querySelectorAll('input[placeholder]').forEach(function (i) {
    if (!i.autocomplete && AUTO[i.placeholder]) i.autocomplete = AUTO[i.placeholder];
  });
  var isField = function (el) { return el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName); };
  document.addEventListener('focusin', function (e) { document.documentElement.classList.toggle('is-typing', isField(e.target)); });
  document.addEventListener('focusout', function (e) { if (!isField(e.relatedTarget)) document.documentElement.classList.remove('is-typing'); });

  /* ---------- Envío de formularios por correo (Web3Forms) ---------- */
  // Cada llave de Web3Forms corresponde a un buzón; la llave no deja ver el correo.
  var KEYS = {
    gcomercial: '2f4f3677-092b-4f71-9125-a519825ac7f5', // gcomercial@puntalsa.com
    vendedores: ['', '', '']        // ventas1, ventas2, ventas3
  };
  function sendMail(key, subject, replyTo, fields) {
    if (!key || !window.fetch) return Promise.resolve(false);
    var body = { access_key: key, subject: subject, from_name: 'Sitio web Puntalsa', botcheck: '' };
    if (replyTo) body.replyto = replyTo;
    for (var k in fields) body[k] = fields[k];
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl && setTimeout(function () { ctl.abort(); }, 15000);
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success === true; }); })
      .catch(function () { return false; })
      .then(function (ok) { if (timer) clearTimeout(timer); return ok; });
  }

  /* ---------- Catálogo PDF: formulario (nombre + correo) y descarga ---------- */
  var PDF = 'assets/catalogo-puntalsa-2026.pdf';
  function sendLead(name, email) {
    sendMail(KEYS.gcomercial, 'Descarga del catálogo 2026 · ' + name, email, { Nombre: name, Correo: email, Pagina: location.href });
  }
  function downloadPdf() {
    var a = document.createElement('a');
    a.href = PDF;
    a.download = 'Catalogo-Puntalsa-2026.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function catSubmit(scope) {
    var name = scope.querySelector('.cat-name').value.trim();
    var email = scope.querySelector('.cat-email').value.trim();
    var err = scope.querySelector('.cat-error');
    var msg = '';
    if (!name) msg = 'Escribe tu nombre';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) msg = 'Escribe un correo válido';
    if (msg) { err.querySelector('.cat-error-msg').textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    sendLead(name, email);
    downloadPdf();
    scope.querySelector('.cat-form').hidden = true;
    scope.querySelector('.cat-sent').hidden = false;
  }
  document.querySelectorAll('[data-cat-scope]').forEach(function (scope) {
    var form = scope.querySelector('form.cat-form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); catSubmit(scope); });
    else scope.querySelectorAll('[data-submit-cat]').forEach(function (b) { b.addEventListener('click', function () { catSubmit(scope); }); });
  });

  var modal = document.querySelector('.cat-modal');
  function openCat(e) {
    if (e) e.preventDefault();
    if (!modal) return;
    modal.hidden = false;
    modal.querySelector('.cat-form').hidden = false;
    modal.querySelector('.cat-sent').hidden = true;
    modal.querySelector('.cat-error').hidden = true;
    var n = modal.querySelector('.cat-name'); if (n) n.focus();
  }
  function closeCat() { if (modal) modal.hidden = true; }
  document.querySelectorAll('[data-open-cat]').forEach(function (a) { a.addEventListener('click', openCat); });
  if (modal) {
    modal.querySelectorAll('[data-close-cat]').forEach(function (el) {
      el.addEventListener('click', function (e) { if (el.hasAttribute('data-backdrop') && e.target !== el) return; closeCat(); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeCat(); });
    modal.querySelectorAll('.cat-name, .cat-email').forEach(function (i) {
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); catSubmit(modal); } });
    });
  }

  /* ---------- Formulario "Escríbenos" de Contacto -> un vendedor al azar ---------- */
  // Cada cotización se asigna al azar a uno de los tres vendedores (reparto parejo con el tiempo).
  function vendorKey() {
    var ks = KEYS.vendedores.filter(Boolean);
    return ks.length ? ks[Math.floor(Math.random() * ks.length)] : KEYS.gcomercial;
  }
  document.querySelectorAll('[data-mail-form]').forEach(function (box) {
    var btn = box.querySelector('[data-mail-submit]');
    var err = box.querySelector('.mail-error');
    function fail(msg) { err.querySelector('.mail-error-msg').textContent = msg; err.hidden = false; }
    btn.addEventListener('click', function () {
      var fields = box.querySelectorAll('input, select, textarea');
      var data = {}, name = '', email = '';
      for (var i = 0; i < fields.length; i++) {
        var el = fields[i], v = (el.value || '').trim();
        if (el.required && !v) { if (el.reportValidity) el.reportValidity(); else el.focus(); return; }
        if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { fail('Escribe un correo válido'); el.focus(); return; }
        var key = el.getAttribute('data-label') || ('Dato ' + (i + 1));
        if (v && v !== 'Seleccionar') data[key] = v;
        if (key === 'Nombre') name = v;
        if (key === 'Correo') email = v;
      }
      err.hidden = true;
      btn.disabled = true;
      var label = btn.textContent;
      btn.textContent = 'Enviando…';
      sendMail(vendorKey(), 'Cotización desde la web · ' + name, email, data)
        .then(function (ok) {
          btn.disabled = false;
          btn.textContent = label;
          if (ok) {
            box.querySelector('.mail-fields').hidden = true;
            box.querySelector('.mail-sent').hidden = false;
          } else {
            fail('No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp al +502 6644 6325.');
          }
        });
    });
  });

  /* ---------- Formulario de cotización -> WhatsApp ---------- */
  document.querySelectorAll('[data-quote]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-quote-scope]') || btn.closest('section') || document;
      var fields = box.querySelectorAll('input, select, textarea');
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].required && !fields[i].value.trim()) { fields[i].reportValidity ? fields[i].reportValidity() : fields[i].focus(); return; }
      }
      var labels = ['Nombre', 'Apellidos', 'Correo', 'Teléfono', 'Producto', 'Mensaje'];
      var lines = [box.getAttribute && box.getAttribute('data-quote-intro') || 'Hola PUNTALSA, quiero solicitar una cotización.'];
      Array.prototype.forEach.call(fields, function (el, i) {
        var x = (el.value || '').trim();
        if (x && x !== 'Seleccionar') lines.push((el.getAttribute('data-label') || labels[i] || 'Dato') + ': ' + x);
      });
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
  });

  /* ---------- Blog de la homepage ---------- */
  var blog = window.PUNTALSA_BLOG;
  if (blog) {
    var img = document.querySelector('.blog-img'), num = document.querySelector('.blog-num'), cap = document.querySelector('.blog-cap');
    document.querySelectorAll('[data-blog]').forEach(function (a) {
      a.addEventListener('mouseenter', function () {
        var b = blog[+a.dataset.blog]; if (!b || !img) return;
        img.src = b.img; img.alt = b.alt; if (num) num.textContent = b.num; if (cap) cap.textContent = b.cap;
      });
    });
    blog.forEach(function (b) { var i = new Image(); i.src = b.img; });
  }
})();
