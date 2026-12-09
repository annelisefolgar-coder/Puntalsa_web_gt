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

  /* ---------- Modal del catálogo PDF ---------- */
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
    var sub = modal.querySelector('[data-submit-cat]');
    if (sub) sub.addEventListener('click', function () {
      var name = modal.querySelector('.cat-name').value.trim();
      var email = modal.querySelector('.cat-email').value.trim();
      var err = modal.querySelector('.cat-error');
      var msg = '';
      if (!name) msg = 'Escribe tu nombre';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) msg = 'Correo no válido';
      if (msg) { err.querySelector('.cat-error-msg').textContent = msg; err.hidden = false; return; }
      err.hidden = true;
      modal.querySelectorAll('.cat-email-out').forEach(function (s) { s.textContent = email; });
      modal.querySelector('.cat-form').hidden = true;
      modal.querySelector('.cat-sent').hidden = false;
      // Por ahora la solicitud llega por WhatsApp (sitio estático, sin servidor de correo).
      window.open(wa('Hola PUNTALSA, soy ' + name + ' (' + email + '). Quisiera recibir el catálogo PDF.'), '_blank', 'noopener');
    });
  }

  /* ---------- Formulario de cotización -> WhatsApp ---------- */
  document.querySelectorAll('[data-quote]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('section') || document;
      var v = Array.prototype.map.call(box.querySelectorAll('input, select, textarea'), function (el) { return (el.value || '').trim(); });
      var labels = ['Nombre', 'Apellidos', 'Correo', 'Teléfono', 'Producto', 'Mensaje'];
      var lines = ['Hola PUNTALSA, quiero solicitar una cotización.'];
      v.forEach(function (x, i) { if (x && x !== 'Seleccionar') lines.push((labels[i] || 'Dato') + ': ' + x); });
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
