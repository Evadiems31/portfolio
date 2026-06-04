// Gestion du menu mobile (Burger Menu)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('is-active');
});

// Fermer le menu mobile lorsqu'on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Gestion du formulaire de contact
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    
    // Tu pourras intégrer ici une API comme EmailJS ou un backend pour envoyer le mail
    alert('Merci pour votre message ! Je vous répondrai dans les plus brefs délais.');
    
    contactForm.reset(); // Réinitialise les champs
});