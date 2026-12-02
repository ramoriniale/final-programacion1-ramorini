// Carrito de compras (plugin smartCart) y envío del pedido por WhatsApp
const TELEFONO_TIENDA = '5491122334455';

$(function () {
    const $carrito = $('#smartcart');

    // Aviso cuando se agrega un producto (se registra antes de iniciar el carrito)
    $carrito.on('itemAdded itemUpdated', function () {
        if (window.iziToast) iziToast.success({ title: 'Agregado', message: 'Producto añadido al pedido', position: 'topRight' });
    });

    // Inicia el carrito
    $carrito.smartCart();

    // El botón "Pedir por WhatsApp" envía el formulario
    $('#form-pedido').on('submit', function (e) {
        e.preventDefault();

        const items = JSON.parse($(this).find('[name="cart_list"]').val() || '[]');
        if (!items.length) return;

        let total = 0;
        const detalle = items.map(item => {
            total += item.product_price * item.product_quantity;
            return `- ${item.product_quantity} x ${item.product_name}`;
        }).join('\n');

        const texto = `¡Hola! Quiero hacer este pedido:\n${detalle}\nTotal: $${total.toLocaleString('es-AR')}`;
        window.open(`https://wa.me/${TELEFONO_TIENDA}?text=${encodeURIComponent(texto)}`, '_blank');
    });
});
