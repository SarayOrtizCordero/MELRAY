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

  /* Códigos de país del WhatsApp: los más usados arriba y después todos, en orden alfabético */
  var PAISES = 'AF93 AL355 DE49 AD376 AO244 AI1264 AG1268 SA966 DZ213 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BD880 BB1246 BH973 BE32 BZ501 BJ229 BM1441 BY375 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 BT975 CV238 KH855 CM237 CA1 QA974 TD235 CL56 CN86 CY357 CO57 KM269 CG242 CD243 KP850 KR82 CI225 CR506 HR385 CU53 CW599 DK45 DM1767 EC593 EG20 SV503 AE971 ER291 SK421 SI386 ES34 US1 EE372 SZ268 ET251 PH63 FI358 FJ679 FR33 GA241 GM220 GE995 GH233 GI350 GD1473 GR30 GL299 GP590 GU1671 GT502 GF594 GG44 GN224 GQ240 GW245 GY592 HT509 HN504 HK852 HU36 IN91 ID62 IQ964 IR98 IE353 IS354 KY1345 CK682 FO298 FK500 MH692 SB677 TC1649 VG1284 VI1340 IL972 IT39 JM1876 JP81 JE44 JO962 KZ7 KE254 KG996 KI686 KW965 LA856 LS266 LV371 LB961 LR231 LY218 LI423 LT370 LU352 MO853 MK389 MG261 MY60 MW265 MV960 ML223 MT356 MA212 MQ596 MU230 MR222 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MZ258 MM95 NA264 NR674 NP977 NI505 NE227 NG234 NO47 NC687 NZ64 OM968 NL31 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PF689 PL48 PT351 PR1787 GB44 CF236 CZ420 DO1809 RE262 RW250 RO40 RU7 WS685 AS1684 KN1869 SM378 PM508 VC1784 LC1758 ST239 SN221 RS381 SC248 SL232 SG65 SX1721 SY963 SO252 LK94 ZA27 SD249 SS211 SE46 CH41 SR597 TH66 TW886 TZ255 TJ992 TL670 TG228 TO676 TT1868 TN216 TM993 TR90 TV688 UA380 UG256 UY598 UZ998 VU678 VA39 VE58 VN84 YE967 DJ253 ZM260 ZW263'.split(' ').map(function (x) { return { iso: x.slice(0, 2), cod: x.slice(2) }; });
  var sel = $('#codigo');
  if (sel) {
    var nombres = window.Intl && Intl.DisplayNames ? new Intl.DisplayNames(['es'], { type: 'region' }) : null;
    PAISES.forEach(function (p) { p.nombre = nombres ? nombres.of(p.iso) : p.iso; });
    var TOP = ['AR', 'ES', 'UY', 'CL', 'MX', 'CO', 'PE', 'PY', 'BO', 'EC', 'BR', 'US'];
    var region = ((navigator.language || '').split('-')[1] || '').toUpperCase();
    var elegido = TOP.indexOf(region) > -1 && region !== 'US' ? region : 'AR';
    var opcion = function (p) { var o = new Option('+' + p.cod + ' ' + p.nombre, p.cod); o.setAttribute('data-iso', p.iso); return o; };
    var grupo = function (titulo, lista) { var g = document.createElement('optgroup'); g.label = titulo; lista.forEach(function (p) { g.appendChild(opcion(p)); }); sel.appendChild(g); };
    sel.textContent = '';
    grupo('Más usados', TOP.map(function (i) { return PAISES.filter(function (p) { return p.iso === i; })[0]; }));
    grupo('Todos los países', PAISES.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }));
    sel.querySelector('[data-iso="' + elegido + '"]').selected = true;
  }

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

  /* Validación en vivo: cada casilla se pone roja o verde mientras se escribe */
  var ig = $('#ig'), igModo = 'ig';
  var IG_AYUDA = 'Tu usuario, por ejemplo @tuhotel';
  var URL_AYUDA = 'Por ejemplo https://tuweb.com o el enlace a tus fotos';
  var IG_RE = /^@[A-Za-z0-9._]{2,30}$/, URL_RE = /^https?:\/\/[^\s\/]+\.[^\s\/]{2,}(\/\S*)?$/i;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  var TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gamil.com': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'outlok.com': 'outlook.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com' };
  function fijarIg() {
    var v = ig.value;
    if (igModo === 'ig') {
      if (/^https?:\/\//i.test(v) || /instagram\.com\//i.test(v)) { igModo = 'url'; marcarModo(); v = /^https?:\/\//i.test(v) ? v : 'https://' + v; }
      else v = '@' + v.replace(/^@+/, '').replace(/\s/g, '');
    }
    if (igModo === 'url') v = /^https?:\/\//i.test(v) ? v.replace(/\s/g, '') : 'https://' + v.replace(/^h?t?t?p?s?:?\/?\/?/i, '').replace(/\s/g, '');
    if (v !== ig.value) ig.value = v;
  }
  function marcarModo() { document.querySelectorAll('.ig-tipo button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === igModo); }); }
  var CAMPOS = [
    { el: form.elements.nombre, live: false, test: function (v) { return v.length >= 2 ? '' : 'Escribí tu nombre.'; }, ok: 'Listo' },
    { el: form.elements.negocio, live: false, test: function (v) { return v.length >= 2 ? '' : 'Escribí el nombre de tu propiedad.'; }, ok: 'Listo' },
    { el: form.elements.telefono, live: true, test: function (v) {
        var d = v.replace(/\D/g, '');
        if (/[^\d\s()+\-.]/.test(v)) return 'Solo números, sin letras.';
        return d.length >= 6 && d.length <= 14 ? '' : 'Revisá el número: tiene que llevar el código de área y entre 6 y 14 dígitos.';
      }, ok: 'Número válido' },
    { el: form.elements.email, live: true, test: function (v) {
        if (!EMAIL_RE.test(v)) return v.indexOf('@') < 0 ? 'Falta el @ y el dominio, por ejemplo nombre@gmail.com' : 'El correo está incompleto, por ejemplo nombre@gmail.com';
        var t = TYPOS[v.split('@')[1].toLowerCase()];
        return t ? '¿Quisiste decir @' + t + '?' : '';
      }, ok: 'Correo válido' },
    { el: ig, live: true, test: function (v) {
        if (igModo === 'ig') return IG_RE.test(v) ? '' : (v.length <= 1 ? 'Escribí tu usuario de Instagram después del @.' : 'El usuario solo lleva letras, números, puntos o guiones bajos.');
        return URL_RE.test(v) ? '' : 'Escribí el enlace completo, por ejemplo https://tuweb.com';
      }, ok: 'Listo' }
  ];
  CAMPOS.forEach(function (c) {
    c.wrap = c.el.closest('.campo-ig, .wa-campo') || c.el.parentNode;
    if (c.wrap.tagName === 'LABEL') c.wrap.classList.add('campo-v');
    c.msg = document.createElement('small'); c.msg.className = 'msg'; c.msg.setAttribute('aria-live', 'polite');
    c.wrap.appendChild(c.msg); c.tocado = false;
    c.el.addEventListener('blur', function () { c.tocado = true; pintar(c); });
    c.el.addEventListener('input', function () {
      if (c.el === ig) fijarIg();
      if (c.live && c.el.value.trim().replace(/^[@]|^https?:\/\//i, '')) c.tocado = true;
      pintar(c);
    });
  });
  CAMPOS[2].el.parentNode.querySelector('select').addEventListener('change', function () { if (CAMPOS[2].tocado) pintar(CAMPOS[2]); });
  function pintar(c) {
    var malo = c.test(c.el.value.trim());
    c.wrap.classList.toggle('bad', c.tocado && !!malo);
    c.wrap.classList.toggle('ok', c.tocado && !malo);
    c.msg.textContent = !c.tocado ? (c.el === ig ? (igModo === 'ig' ? IG_AYUDA : URL_AYUDA) : '') : (malo ? malo : '✓ ' + c.ok);
    c.el.setAttribute('aria-invalid', c.tocado && malo ? 'true' : 'false');
    return !malo;
  }
  CAMPOS[4].msg.textContent = IG_AYUDA;
  document.querySelectorAll('.ig-tipo button').forEach(function (b) {
    b.addEventListener('click', function () {
      igModo = b.getAttribute('data-t'); ig.value = igModo === 'ig' ? '@' : 'https://'; marcarModo();
      ig.setAttribute('inputmode', 'url'); CAMPOS[4].tocado = false; pintar(CAMPOS[4]); ig.focus();
      var n = ig.value.length; try { ig.setSelectionRange(n, n); } catch (e) {}
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return form.elements[n].value.trim(); };
    var err = $('#err'), primero = null;
    CAMPOS.forEach(function (c) { c.tocado = true; if (!pintar(c) && !primero) primero = c; });
    if (primero) {
      err.textContent = 'Revisá las casillas en rojo para poder enviar tu demo.';
      primero.el.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); primero.el.focus({ preventScroll: true }); return;
    }
    err.textContent = ''; $('#enviar').disabled = true;
    var detalle = 'Propiedad: ' + v('negocio') + ' · Tiene: ' + (ans.tipo || '-') + ' · Web hoy: ' + (ans.web || '-') + ' · Quiere consultas: ' + (ans.cuando || '-') + (plan ? ' · Plan que miró: ' + plan : '') + ' · Novedades por correo: ' + (form.elements.novedades.checked ? 'SÍ, aceptó' : 'no');
    var data = { origen: 'demo', nombre: v('nombre'), negocio: v('negocio'), telefono: v('telefono').charAt(0) === '+' ? v('telefono') : '+' + v('codigo') + ' ' + v('telefono'), email: v('email'), instagram: v('instagram'), web: '', detalle: detalle, empresa_web: v('empresa_web') };
    var ctrl = new AbortController(), t = setTimeout(function () { ctrl.abort(); }, 10000);
    fetch('/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl.signal })
      .then(function (r) { return r.ok; }).catch(function () { return false; })
      .then(function (ok) {
        clearTimeout(t); form.hidden = true;
        if (ok) { $('#ok').hidden = false; if (window.melrayEvento) window.melrayEvento('Lead'); return; }
        $('#wa').href = 'https://wa.me/34644888144?text=' + encodeURIComponent('Hola, soy ' + data.nombre + '. Quiero mi demo para ' + data.negocio + '. ' + detalle + '. Instagram, web o fotos: ' + (data.instagram || '-') + '. Correo: ' + data.email);
        $('#fallback').hidden = false;
      });
  });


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
