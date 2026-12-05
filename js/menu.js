(function () {
  var boton = document.getElementById('burger'), panel = document.getElementById('panel'), atajos = document.getElementById('atajos');
  var abrir = function (si) { panel.hidden = !si; boton.setAttribute('aria-expanded', si ? 'true' : 'false'); };
  /* Arriba del todo se ven los atajos; cuando quedan atrás aparece la hamburguesa */
  var mirar = function () {
    var bajo = atajos.getBoundingClientRect().bottom < 70;
    document.body.classList.toggle('bajo', bajo);
    if (!bajo) abrir(false);
  };
  /* El logo en su propia página vuelve arriba del todo, con la franja a la vista */
  document.querySelector('.brand').addEventListener('click', function (e) {
    if (this.pathname !== location.pathname) return;
    e.preventDefault(); history.replaceState(null, '', location.pathname); scrollTo({ top: 0, behavior: 'smooth' });
  });
  boton.addEventListener('click', function () { abrir(panel.hidden); });
  panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') abrir(false); });
  addEventListener('scroll', mirar, { passive: true });
  addEventListener('resize', mirar);
  mirar();
})();
