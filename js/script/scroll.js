window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header && window.scrollY > 5) {
        header.style.boxShadow = '0 10px 10px rgba(0, 0, 0, 0.5)';
    } else if (header) {
        header.style.boxShadow = 'none';
    }
});

export function initScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      console.log(`Iniciando scroll suave para: ${targetId}`);
      e.preventDefault();
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
}
