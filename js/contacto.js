// Formulario de contacto: arma el mensaje y lo abre en WhatsApp
const TELEFONO_TIENDA = '5491122334455';

$(function () {
    $('#formulario-contacto').on('submit', function (e) {
        e.preventDefault();

        const texto = `¡Hola! Soy ${$('#nombre').val()}.\n${$('#mensaje').val()}\n` +
            `Email: ${$('#email').val()}\nTeléfono: ${$('#telefono').val()}`;
        window.open(`https://wa.me/${TELEFONO_TIENDA}?text=${encodeURIComponent(texto)}`, '_blank');

        if (window.iziToast) iziToast.info({ title: 'Casi listo', message: 'Confirmá el envío en WhatsApp.', position: 'topRight' });
        this.reset();
    });
});
