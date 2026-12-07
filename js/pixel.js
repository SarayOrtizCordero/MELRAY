/* Píxel de Meta. Solo se carga si la persona aceptó la categoría «Publicidad» en el aviso de cookies. */
(function () {
  var ID = '1148736794683893', activo = false;
  function permitido() {
    try { var c = JSON.parse(localStorage.getItem('melray_consent')); return !!(c && c.publicidad); } catch (e) { return false; }
  }
  function cargar() {
    if (activo || !permitido()) return;
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    var s = document.createElement('script');
    s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    f('set', 'autoConfig', false, ID); /* no recoge solo botones ni datos de formularios */
    f('init', ID);
    f('track', 'PageView');
    activo = true;
  }
  window.melrayEvento = function (nombre) { if (activo && permitido()) window.fbq('track', nombre); };
  addEventListener('melray:consent', function () {
    if (activo) window.fbq('consent', permitido() ? 'grant' : 'revoke');
    else cargar();
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a[href^="https://wa.me/"]')) window.melrayEvento('Contact');
  }, true);
  cargar();
})();
