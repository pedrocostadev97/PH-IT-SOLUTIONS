// PH IT Solutions — scripts do site

// Abre/fecha o menu no mobile
function toggleMenu(btn) {
  var nav = document.getElementById('navLinks');
  var open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
}

// Fecha o menu ao clicar em um link (mobile)
document.querySelectorAll('#navLinks a').forEach(function (a) {
  a.addEventListener('click', function () {
    document.getElementById('navLinks').classList.remove('open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  });
});
