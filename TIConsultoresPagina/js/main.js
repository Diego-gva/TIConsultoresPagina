/* TIConsultores — JS: comportamiento del menú móvil */

// Elementos del DOM
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

// Abrir / cerrar menú en móvil
menuToggle.addEventListener('click', function () {
  const estaAbierto = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', estaAbierto);
});

// Al pulsar un enlace, cerrar el menú (móvil)
const enlaces = nav.querySelectorAll('a');
enlaces.forEach(function (enlace) {
  enlace.addEventListener('click', function () {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
  });
});
