// Catálogo de productos (se usa en el inicio y en la página de productos)
const catalogoProductos = [
    { id: 1, nombre: "Espresso Italiano Clásico", descripcion: "Intenso y aromático café importado, con crema persistente. 100% Arábica.", precio: 4000, imagen: "img/producto-1.jpg", categoria: "Cafés" },
    { id: 2, nombre: "Medialunas (x3)", descripcion: "Receta tradicional porteña con el toque artesanal de la masa madre. Suave y mantecosa.", precio: 4800, imagen: "img/producto-2.jpg", categoria: "Panadería" },
    { id: 3, nombre: "Torta de Ricotta y Limón", descripcion: "Pastelería casera. Fresca ricotta y un toque ácido de limón natural.", precio: 9500, imagen: "img/producto-3.jpg", categoria: "Pastelería" },
    { id: 4, nombre: "Latte de Vainilla", descripcion: "Elaborado con nuestro espresso y sirope casero de vainilla natural.", precio: 7000, imagen: "img/producto-4.jpg", categoria: "Cafés" },
    { id: 5, nombre: "Pan de Campo (500g)", descripcion: "Fermentación lenta de 24 h. Corteza crujiente y miga aireada.", precio: 7500, imagen: "img/producto-5.jpg", categoria: "Panadería" },
    { id: 6, nombre: "Cheesecake", descripcion: "Clásico con base de galletas y topping de frutos rojos de estación.", precio: 11000, imagen: "img/producto-6.jpg", categoria: "Pastelería" },
    { id: 7, nombre: "Capuchino Tradicional", descripcion: "El equilibrio perfecto entre espresso, leche vaporizada y espuma de leche.", precio: 6800, imagen: "img/producto-7.jpg", categoria: "Cafés" },
    { id: 8, nombre: "Focaccia de Romero y Sal Marina", descripcion: "Ideal para acompañar. Ligera, aceite de oliva y hierbas frescas.", precio: 6500, imagen: "img/producto-8.jpg", categoria: "Panadería" },
    { id: 9, nombre: "Café Zafiro", descripcion: "Nuestra especialidad, café con leche Zafiro.", precio: 7500, imagen: "img/producto-9.jpg", categoria: "Cafés" }
];

// Muestra el precio con formato argentino
function formatearPrecio(precio) {
    return '$' + precio.toLocaleString('es-AR');
}

// Parte visual común de las tarjetas
function crearImagen(producto) {
    return `<img data-name="product_image" src="${producto.imagen}" class="card-img-top imagen-producto" alt="${producto.nombre}">`;
}

// Tarjetas de la página de productos, con las clases que necesita smartCart
function inicializarCatalogo(productos) {
    const contenedor = document.getElementById('productos-contenedor');
    if (!contenedor) return;

    contenedor.innerHTML = productos.map(producto => `
        <div class="col-md-6 col-xl-4 producto-card" data-categoria="${producto.categoria}">
            <div class="card h-100 shadow-sm border-0 sc-product-item">
                ${crearImagen(producto)}
                <div class="card-body d-flex flex-column">
                    <h2 class="card-title h5" data-name="product_name">${producto.nombre}</h2>
                    <p class="card-text text-muted">${producto.descripcion}</p>
                    <div class="mt-auto">
                        <p class="lead text-primary fw-bold mb-2">${formatearPrecio(producto.precio)}</p>
                        <input type="hidden" name="product_price" value="${producto.precio}">
                        <input type="hidden" name="product_id" value="${producto.id}">
                        <button type="button" class="btn btn-oliva w-100 sc-add-to-cart">
                            <i class="bi bi-cart-plus"></i> Agregar al pedido
                        </button>
                    </div>
                </div>
            </div>
        </div>`).join('');
}

// Tres productos destacados para el inicio (uno por categoría)
function mostrarDestacados(productos) {
    const contenedor = document.getElementById('destacados-contenedor');
    if (!contenedor) return;

    contenedor.innerHTML = productos.slice(0, 3).map(producto => `
        <div class="col-md-4" data-aos="fade-up">
            <div class="card h-100 shadow-sm border-0">
                ${crearImagen(producto)}
                <div class="card-body text-center">
                    <h3 class="card-title h5">${producto.nombre}</h3>
                    <p class="card-text text-muted">${producto.descripcion}</p>
                    <p class="lead text-primary fw-bold mb-0">${formatearPrecio(producto.precio)}</p>
                </div>
            </div>
        </div>`).join('');
}

// Filtros por categoría
function activarFiltros() {
    const filtros = document.querySelectorAll('.filtro-producto');

    filtros.forEach(filtro => {
        filtro.addEventListener('click', function () {
            const categoria = this.dataset.filtro;

            // Marca el botón activo
            filtros.forEach(f => f.classList.remove('active'));
            this.classList.add('active');

            // Muestra solo las tarjetas de la categoría elegida
            document.querySelectorAll('.producto-card').forEach(card => {
                const coincide = categoria === 'Todos' || card.dataset.categoria === categoria;
                card.classList.toggle('d-none', !coincide);
            });
        });
    });
}

// Se ejecuta cuando el HTML terminó de cargar
document.addEventListener('DOMContentLoaded', () => {
    inicializarCatalogo(catalogoProductos);
    mostrarDestacados(catalogoProductos);
    activarFiltros();
});
