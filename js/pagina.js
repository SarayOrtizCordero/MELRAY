(function () {
  var $ = function (s) { return document.querySelector(s); };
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


  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!quieto && 'IntersectionObserver' in window) {
    var els = document.querySelectorAll('.card, .ruta li, .tour article, .chat p, .frases p, .cierre, .steps li');
    var ver = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto2'); ver.unobserve(e.target); } }); }, { threshold: .15 });
    els.forEach(function (t) { t.classList.add('sube'); ver.observe(t); });
  }
  var calc = function () {
    if (!$('#c-noches')) return;
    var n = +$('#c-noches').value || 0, p = +$('#c-precio').value || 0, c = +$('#c-com').value || 0;
    $('#c-res').textContent = $('#c-mon').value + ' ' + Math.round(n * p * c / 100 * 12).toLocaleString('es-AR');
  };
  /* Al cambiar de moneda se pone un precio de ejemplo, salvo que ya hayan escrito el suyo. */
  var EJEMPLO = { USD: 100, EUR: 100, ARS: 100000, MXN: 1800, COP: 350000 }, propio = false;
  if ($('#c-mon')) {
    $('#c-precio').addEventListener('input', function () { propio = true; });
    $('#c-mon').addEventListener('change', function () { if (!propio) $('#c-precio').value = EJEMPLO[this.value]; calc(); });
  }
  ['#c-noches', '#c-precio', '#c-com'].forEach(function (s) { if ($(s)) $(s).addEventListener('input', calc); });
  calc();
  /* El menú del celular se cierra al elegir una opción */
  document.querySelectorAll('#menu a').forEach(function (a) { a.addEventListener('click', function () { document.getElementById('menu').open = false; }); });
})();
