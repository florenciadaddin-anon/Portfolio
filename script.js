document.addEventListener('DOMContentLoaded', () => {

  /* =========================================
     1. CORTINA DE APERTURA
     ========================================= */
  const cortina = document.getElementById('cortina');
  if (cortina) {
    setTimeout(() => cortina.classList.add('abierta'), 500);
  }

  /* =========================================
     2. MENÚ MÓVIL
     ========================================= */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const abierto = nav.classList.toggle('abierto');
      navToggle.setAttribute('aria-expanded', abierto);
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('abierto');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================
     3. FILTRO DE OBRA
     ========================================= */
  const filtros = document.querySelectorAll('.filtro');
  const items = document.querySelectorAll('.obra-item');

  filtros.forEach(boton => {
    boton.addEventListener('click', () => {
      filtros.forEach(b => b.classList.remove('es-activo'));
      boton.classList.add('es-activo');

      const categoria = boton.dataset.filtro;
      items.forEach(item => {
        const coincide = categoria === 'todos' || item.dataset.categoria === categoria;
        item.classList.toggle('oculto', !coincide);
      });
    });
  });

  /* =========================================
     4. REVELADO AL HACER SCROLL
     ========================================= */
  const revelables = document.querySelectorAll(
    '.reel, .obra, .perfil, .contacto, .obra-item, .titulo-seccion'
  );
  revelables.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  revelables.forEach(el => observer.observe(el));

  /* =========================================
     5. FORMULARIO DE CONTACTO (demo sin backend)
     ========================================= */
  const form = document.getElementById('formContacto');
  const nota = document.getElementById('formNota');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Conectar aquí con un servicio real (Formspree, EmailJS, backend propio, etc.)
      nota.textContent = '✓ Mensaje enviado. Te responderé pronto.';
      form.reset();
      setTimeout(() => { nota.textContent = ''; }, 5000);
    });
  }

});
