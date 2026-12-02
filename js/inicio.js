// Plugins de la página de inicio
$(function () {
    // Carrusel de especialidades
    $('.owl-carousel').owlCarousel({
        items: 1,
        loop: true,
        margin: 20,
        autoplay: true,
        autoplayTimeout: 3000
    });
});

// Animaciones al hacer scroll. 
window.addEventListener('load', () => {
    if (window.AOS) AOS.init({ duration: 700, once: true });
});
