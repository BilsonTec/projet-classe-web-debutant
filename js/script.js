// @ts-nocheck

document.addEventListener('DOMContentLoaded', function() {

    const navbar = document.getElementById('navbar');

    // Fonction pour gérer le scroll de la navbar
    function handleNavbarScroll() {
        if (window.scrollY > 220) {
            navbar.classList.add('fixed');
        } else {
            navbar.classList.remove('fixed');
        }
    }

    // Écouteur de scroll
    window.addEventListener('scroll', handleNavbarScroll);

    // Initialiser AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,   // animation qu'une seule fois
        mirror: false // ne pas répéter l'animation quand on remonte
    });
});


