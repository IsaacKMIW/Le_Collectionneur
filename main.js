const elements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

const testimonials = document.querySelectorAll(".testi-card");
let current = 0;

function showTestimonial(index) {
  testimonials.forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });
}

function nextTestimonial() {
  current = (current + 1) % testimonials.length;
  showTestimonial(current);
}

// Changement toutes les 4 secondes
setInterval(nextTestimonial, 4000);

// BURGER MENU
const burgerMenu = document.querySelector('.burger-menu');
const menuOverlay = document.querySelector('.menu-overlay');

burgerMenu.addEventListener('click', () => {
  burgerMenu.classList.toggle('active');
  menuOverlay.classList.toggle('active');
  
  // Gestion de l'accessibilité
  const isActive = menuOverlay.classList.contains('active');
  burgerMenu.setAttribute('aria-expanded', isActive);
  
  // Empêcher le scroll du body quand le menu est ouvert
  document.body.style.overflow = isActive ? 'hidden' : '';
});

// Fermer le menu en cliquant sur un lien
const menuLinks = document.querySelectorAll('.menu-overlay-content a');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    burgerMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    burgerMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});