export function menuHamburguer() {
  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      // Alterna as classes para animar o ícone e mostrar o menu
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Fecha o menu automaticamente ao clicar em qualquer link (âncora)
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}
