(function () {
  var $ = function (s) { return document.querySelector(s); };

  /* Opiniones reales: agregar acá { texto, nombre, lugar } con permiso de quien lo dijo.
     Mientras esté vacío, la sección no se muestra. */
  var OPINIONES = [
    { texto: 'Quedamos muy contentos con el resultado. La web quedó mucho más profesional de lo que teníamos antes y, sobre todo, es muy fácil para nuestros huéspedes encontrar toda la información. Estamos empezando a recibir más consultas directamente desde la web y eso es justo lo que buscábamos.', nombre: 'Martín Ferrero', lugar: 'CEO & Owner · Hospitality' },
    { texto: 'Me encantó cómo quedó todo. Queríamos algo moderno, que mostrara bien las propiedades y que fuera fácil de usar desde el celular. La verdad es que superó nuestras expectativas. Ahora tenemos un lugar propio donde mostrar nuestros alojamientos sin depender exclusivamente de las plataformas.', nombre: 'Lucía Benítez', lugar: 'Property Manager · Vacation Rentals' },
    { texto: 'Entendieron rápidamente lo que necesitábamos y lograron darle a nuestra marca una imagen mucho más cuidada. La web nos está ayudando a generar consultas directas y a que los huéspedes conozcan mejor nuestra propuesta antes de reservar.', nombre: 'Nicolás Valverde', lugar: 'Founder & CEO · Boutique Accommodation' }
  ];
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (OPINIONES.length) {
    var actual = 0, fig = $('#opinion'), dots = $('#op-dots'), reloj;
    var seguir = function (ms) { clearTimeout(reloj); reloj = setTimeout(function () { ver((actual + 1) % OPINIONES.length); seguir(4500); }, ms); };
    var ver = function (i) {
      actual = i;
      var o = OPINIONES[i];
      fig.classList.remove('entra'); void fig.offsetWidth; fig.classList.add('entra');
      $('#op-texto').textContent = '«' + o.texto + '»';
      $('#op-nombre').textContent = o.nombre; $('#op-cargo').textContent = o.lugar;
      dots.querySelectorAll('button').forEach(function (d, k) { d.classList.toggle('on', k === i); });
    };
    OPINIONES.forEach(function (o, i) {
      var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Opinión de ' + o.nombre);
      d.addEventListener('click', function () { ver(i); seguir(9000); });
      dots.appendChild(d);
    });
    $('#opiniones').hidden = false; ver(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) seguir(4000); else clearTimeout(reloj); }, { threshold: .25 }).observe($('#opiniones'));
    } else seguir(4000);
  }

  /* Movimiento: aparición al bajar y, en pantallas táctiles, la tarjeta del centro se enciende */
  var tocables = document.querySelectorAll('.card, .steps li, .shot, .mant, details');
  if (!quieto && 'IntersectionObserver' in window) {
    var ver2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); ver2.unobserve(e.target); } }); }, { threshold: .12 });
    tocables.forEach(function (t) { if (t.id !== 'funnel' && !t.classList.contains('done')) { t.classList.add('aparece'); ver2.observe(t); } });
    if (matchMedia('(hover: none)').matches) {
      var centro = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); }); }, { rootMargin: '-35% 0px -35% 0px' });
      tocables.forEach(function (t) { centro.observe(t); });
    }
  }
  document.querySelectorAll('.plan').forEach(function (p) {
    p.addEventListener('click', function () { document.querySelectorAll('.plan').forEach(function (x) { x.classList.remove('sel'); }); p.classList.add('sel'); });
  });

  function calc() {
    if (!$('#c-noches')) return;
    var n = +$('#c-noches').value || 0, p = +$('#c-precio').value || 0, c = +$('#c-com').value || 0;
    $('#c-res').textContent = $('#c-mon').value + ' ' + Math.round(n * p * c / 100 * 12).toLocaleString('es-AR');
  }
  /* Al cambiar de moneda se pone un precio de ejemplo, salvo que ya hayan escrito el suyo. */
  var EJEMPLO = { USD: 100, EUR: 100, ARS: 100000, MXN: 1800, COP: 350000 }, propio = false;
  if ($('#c-mon')) {
    $('#c-precio').addEventListener('input', function () { propio = true; });
    $('#c-mon').addEventListener('change', function () { if (!propio) $('#c-precio').value = EJEMPLO[this.value]; calc(); });
  }
  ['#c-noches', '#c-precio', '#c-com'].forEach(function (s) { if ($(s)) $(s).addEventListener('input', calc); });
  calc();

  var form = $('#funnel'), step = 1, ans = {}, plan = '';
  function go(n) {
    step = n;
    form.querySelectorAll('.step').forEach(function (s) { s.hidden = +s.getAttribute('data-step') !== n; });
    $('#stepno').textContent = 'Paso ' + n + ' de 4';
    $('#back').hidden = n === 1;
  }
  form.querySelectorAll('.opts button').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.parentNode;
      box.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); ans[box.getAttribute('data-k')] = b.textContent; go(step + 1);
    });
  });
  $('#back').addEventListener('click', function () { go(step - 1); });
  document.querySelectorAll('[data-plan]').forEach(function (a) { a.addEventListener('click', function () { plan = a.getAttribute('data-plan'); var el = $('#elegido'); el.textContent = 'Elegiste la opción: ' + plan; el.hidden = false; }); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return form.elements[n].value.trim(); };
    var err = $('#err');
    if (!v('nombre') || !v('negocio') || !v('telefono') || !v('instagram') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) {
      err.textContent = 'Completá tu nombre, el de tu propiedad, WhatsApp, un correo válido y tu Instagram, web o enlace a tus fotos y videos.'; return;
    }
    err.textContent = ''; $('#enviar').disabled = true;
    var detalle = 'Propiedad: ' + v('negocio') + ' · Tiene: ' + (ans.tipo || '-') + ' · Web hoy: ' + (ans.web || '-') + ' · Quiere consultas: ' + (ans.cuando || '-') + (plan ? ' · Plan que miró: ' + plan : '');
    var data = { origen: 'demo', nombre: v('nombre'), negocio: v('negocio'), telefono: v('telefono'), email: v('email'), instagram: v('instagram'), web: '', detalle: detalle, empresa_web: v('empresa_web') };
    var ctrl = new AbortController(), t = setTimeout(function () { ctrl.abort(); }, 10000);
    fetch('/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl.signal })
      .then(function (r) { return r.ok; }).catch(function () { return false; })
      .then(function (ok) {
        clearTimeout(t); form.hidden = true;
        if (ok) { $('#ok').hidden = false; return; }
        $('#wa').href = 'https://wa.me/34644888144?text=' + encodeURIComponent('Hola, soy ' + data.nombre + '. Quiero mi demo para ' + data.negocio + '. ' + detalle + '. Instagram, web o fotos: ' + (data.instagram || '-') + '. Correo: ' + data.email);
        $('#fallback').hidden = false;
      });
  });

  var sticky = $('.sticky');
  addEventListener('scroll', function () {
    var d = $('#demo').getBoundingClientRect();
    sticky.classList.toggle('show', scrollY > 600 && d.top > innerHeight);
  }, { passive: true });

  /* Cookies: se guarda la elección. Cualquier medición o píxel que se sume debe cargarse solo si
     el consentimiento lo permite (leer localStorage melray_consent o el evento "melray:consent"). */
  var CK = 'melray_consent', banner = $('#cookies');
  var leer = function () { try { return JSON.parse(localStorage.getItem(CK)); } catch (e) { return null; } };
  var guardar = function (med, pub) {
    var v = { medicion: med, publicidad: pub, fecha: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(CK, JSON.stringify(v)); } catch (e) {}
    banner.hidden = true; dispatchEvent(new CustomEvent('melray:consent', { detail: v }));
  };
  if (!leer()) banner.hidden = false;
  $('#ck-all').addEventListener('click', function () { guardar(true, true); });
  $('#ck-no').addEventListener('click', function () { guardar(false, false); });
  $('#ck-some').addEventListener('click', function () {
    var op = $('#ck-op');
    if (op.hidden) { op.hidden = false; this.textContent = 'Guardar elección'; return; }
    guardar($('#ck-med').checked, $('#ck-pub').checked);
  });
  $('#ck-open').addEventListener('click', function () { banner.hidden = false; });

  /* Ventana pequeña que invita a pedir la demo: aparece dos veces como mucho por visita */
  var pop = $('#pop'), vistos = {}, cerrado = 0;
  var MOMENTOS = [
    ['#como', '¿Hiciste la cuenta? Mirá cómo se vería tu web propia. La demo es gratis.'],
    ['#opiniones', 'Tu demo puede estar lista en 48 horas hábiles. La pedís en un minuto.']
  ];
  $('#pop-x').addEventListener('click', function () { pop.hidden = true; cerrado++; });
  $('#pop-demo').addEventListener('click', function () { pop.hidden = true; cerrado = 2; });
  addEventListener('scroll', function () {
    if ($('#funnel').getBoundingClientRect().top < innerHeight * 0.75) { pop.hidden = true; return; }
    if (cerrado >= 2 || !banner.hidden) return;
    MOMENTOS.forEach(function (m) {
      if (!vistos[m[0]] && $(m[0]).getBoundingClientRect().top < innerHeight * 0.6) {
        vistos[m[0]] = true; $('#pop-t').textContent = m[1]; pop.hidden = false;
      }
    });
  }, { passive: true });
})();
