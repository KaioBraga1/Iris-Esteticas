(function () {
  'use strict';

  // Ano atual no rodapé
  document.querySelectorAll('[data-ano]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu no celular
  var botao = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function alternar(aberto) {
    menu.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
    botao.querySelector('.menu-txt').textContent = aberto ? 'Fechar' : 'Menu';
  }
  botao.addEventListener('click', function () {
    alternar(!menu.classList.contains('aberto'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) alternar(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) {
      alternar(false);
      botao.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.topo')) alternar(false);
  });

  // Aparecer ao rolar
  var itens = document.querySelectorAll('.revela');
  if (!('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    var n = 0;
    entradas.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.style.setProperty('--atraso', n++ * 80 + 'ms');
      en.target.classList.add('visivel');
      obs.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  itens.forEach(function (el) { obs.observe(el); });

  // O botão flutuante some enquanto o botão do topo da página está visível
  var principal = document.querySelector('.hero .btn');
  var flutuante = document.querySelector('.flutuante');
  if (principal && flutuante) {
    new IntersectionObserver(function (en) {
      flutuante.classList.toggle('oculto', en[0].isIntersecting);
    }).observe(principal);
  }
})();
