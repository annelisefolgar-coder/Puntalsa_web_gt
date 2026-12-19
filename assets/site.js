/* Puntalsa · interacción compartida del sitio (sin dependencias) */
(function () {
  var WA = '50266446325';
  function wa(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  /* ---------- Menú de productos ---------- */
  document.querySelectorAll('.prod-wrap').forEach(function (wrap) {
    var menu = wrap.querySelector('.prod-menu');
    if (!menu) return;
    var t;
    function open() { clearTimeout(t); menu.hidden = false; }
    function close() { clearTimeout(t); t = setTimeout(function () { menu.hidden = true; }, 140); }
    wrap.addEventListener('mouseenter', open);
    wrap.addEventListener('mouseleave', close);
    wrap.addEventListener('focusin', open);
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) close(); });
    function pick(k) {
      menu.querySelectorAll('.pm-cat').forEach(function (c) { c.classList.toggle('is-on', c.dataset.cat === k); });
      menu.querySelectorAll('.pm-list').forEach(function (l) { l.hidden = l.dataset.list !== k; });
    }
    menu.querySelectorAll('.pm-cat').forEach(function (c) {
      c.addEventListener('mouseenter', function () { pick(c.dataset.cat); });
      c.addEventListener('click', function () { pick(c.dataset.cat); });
    });
  });

  /* ---------- Menú móvil ---------- */
  var header = document.querySelector('header');
  if (header) {
    var row = header.firstElementChild;
    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Abrir menú');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    row.insertBefore(btn, row.children[1]);
    btn.addEventListener('click', function () {
      var on = header.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }

  /* ---------- Catálogo PDF: formulario (nombre + correo) y descarga ---------- */
  var PDF = 'assets/catalogo-puntalsa-2026.pdf';
  // Cada solicitud llega por correo a ventas vía FormSubmit (sitio estático, sin servidor propio).
  // La primera vez, FormSubmit manda a gcomercial un correo de activación que hay que confirmar.
  var LEAD_URL = 'https://formsubmit.co/ajax/gcomercial@puntalsa.com';
  function sendLead(name, email) {
    if (!window.fetch) return;
    fetch(LEAD_URL, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'Descarga del catálogo 2026 · ' + name,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
        Nombre: name,
        Correo: email,
        Pagina: location.href
      })
    }).catch(function () {});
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

  /* ---------- Formulario "Escríbenos" de Contacto -> un vendedor al azar (FormSubmit) ---------- */
  // Cada cotización se asigna al azar a uno de los tres vendedores (reparto parejo con el tiempo).
  // Los correos no se muestran en el sitio; van codificados aquí. Cuando cada vendedor active
  // FormSubmit, conviene reemplazarlos por el alias aleatorio que FormSubmit les da.
  var VENDORS = ['dmVudGFzMUBwdW50YWxzYS5jb20=', 'dmVudGFzMkBwdW50YWxzYS5jb20=', 'dmVudGFzM0BwdW50YWxzYS5jb20='];
  function vendorUrl() {
    var v = VENDORS[Math.floor(Math.random() * VENDORS.length)];
    // Codificado en base64 (termina en =) o alias de FormSubmit tal cual.
    return 'https://formsubmit.co/ajax/' + (/=$/.test(v) ? atob(v) : v);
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
      data._subject = 'Cotización desde la web · ' + name;
      data._replyto = email;
      data._template = 'table';
      data._captcha = 'false';
      btn.disabled = true;
      var label = btn.textContent;
      btn.textContent = 'Enviando…';
      fetch(vendorUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && String(j.success) !== 'false'; }); })
        .catch(function () { return false; })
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
