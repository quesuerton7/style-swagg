// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cerrar menú al tocar un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Animación de contadores al hacer scroll
const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

const startCounters = () => {
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    const duration = 1500;
    const stepTime = 20;
    const increment = target / (duration / stepTime);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString('es-AR');
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString('es-AR');
      }
    }, stepTime);
  });
};

const statsSection = document.querySelector('.stats-grid');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  });
}, { threshold: 0.4 });

if (statsSection) observer.observe(statsSection);
