import { initScroll } from './script/scroll.js';
import { initReveal } from './script/reveal.js';
import { menuHamburguer } from './script/menu-hamburguer.js';
import { initAgendamento } from './script/agendamento.js';

function init() {
  initScroll();
  initReveal();
  menuHamburguer();
  initAgendamento();
}

init();