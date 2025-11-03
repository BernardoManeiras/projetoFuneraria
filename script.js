document.addEventListener('DOMContentLoaded', () => {
  // ===== MENU MOBILE =====
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if(menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // ===== FILTROS DO CATÁLOGO =====
  const filtroBtns = document.querySelectorAll('.filtro-btn');
  const produtos = document.querySelectorAll('.produto');

  filtroBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Marcar botão ativo
      filtroBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      produtos.forEach(prod => {
        const categoria = prod.dataset.category;

        if(filter === 'all' || categoria === filter) {
          prod.style.display = 'block';
          // Forçar reflow
          void prod.offsetWidth;
          prod.style.opacity = '1';
        } else {
          prod.style.opacity = '0';
          setTimeout(() => {
            prod.style.display = 'none';
          }, 300); // mesmo tempo da transição
        }
      });
    });
  });

  // ===== Inicializar todos os produtos visíveis =====
  produtos.forEach(prod => {
    prod.style.opacity = '1';
    prod.style.transition = 'opacity 0.3s ease';
  });
});



