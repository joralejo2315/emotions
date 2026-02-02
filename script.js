// Variables del carrito
let cart = [];

// Cargar carrito desde localStorage al iniciar
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        cart = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}
// Función para abrir/cerrar menú hamburguesa
function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
}

// Función para cerrar menú
function cerrarMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
}

// Guardar carrito en localStorage
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(cart));
}

// Función para agregar artículos al carrito
function agregarCarrito(nombre, precio) {
    const item = cart.find(item => item.nombre === nombre);
    
    if (item) {
        item.cantidad++;
    } else {
        cart.push({ nombre, precio, cantidad: 1 });
    }
    
    guardarCarrito();
    actualizarCarrito();
    alert(`✓ ${nombre} agregado al carrito!`);
}

// Función para eliminar artículo del carrito
function eliminarDelCarrito(nombre) {
    cart = cart.filter(item => item.nombre !== nombre);
    guardarCarrito();
    actualizarCarrito();
    mostrarCarrito();
}

// Función para aumentar cantidad
function aumentarCantidad(nombre) {
    const item = cart.find(item => item.nombre === nombre);
    if (item) {
        item.cantidad++;
        guardarCarrito();
        actualizarCarrito();
        mostrarCarrito();
    }
}

// Función para disminuir cantidad
function disminuirCantidad(nombre) {
    const item = cart.find(item => item.nombre === nombre);
    if (item) {
        if (item.cantidad > 1) {
            item.cantidad--;
        } else {
            eliminarDelCarrito(nombre);
            return;
        }
        guardarCarrito();
        actualizarCarrito();
        mostrarCarrito();
    }
}

// Función para actualizar el carrito
function actualizarCarrito() {
    const cartBadge = document.getElementById('cart-badge');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);
    cartBadge.textContent = totalItems;
    
    const total = cart.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Función para mostrar el carrito en el modal
function mostrarCarrito() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        return;
    }
    
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="disminuirCantidad('${item.nombre}')">-</button>
                <span>${item.cantidad}</span>
                <button class="quantity-btn" onclick="aumentarCantidad('${item.nombre}')">+</button>
            </div>
            <div>
                <strong>$${(item.precio * item.cantidad).toFixed(2)}</strong>
            </div>
            <button class="remove-btn" onclick="eliminarDelCarrito('${item.nombre}')">Eliminar</button>
        </div>
    `).join('');
}

// Función para abrir el modal del carrito
function abrirCarrito(event) {
    event.preventDefault();
    mostrarCarrito();
    document.getElementById('cart-modal').style.display = 'block';
}

// Función para cerrar el modal del carrito
function cerrarCarrito() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Función para proceder al pago
function procederPago() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    alert(`¡Gracias por tu compra!\nTotal: $${total.toFixed(2)}\n\nTu pedido será procesado pronto.`);
    cart = [];
    guardarCarrito();
    actualizarCarrito();
    cerrarCarrito();
}

// Función para mostrar un mensaje
function mostrarMensaje() {
    alert('¡Bienvenido a Crispeta! Explora nuestra tienda de gorras. 😊');
}

// Función para enviar el formulario
function enviarFormulario(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const form = event.target;
    const inputs = form.querySelectorAll('input, textarea');
    
    // Simulamos el envío del formulario
    console.log('Formulario enviado');
    
    // Mostrar mensaje de éxito
    alert('¡Gracias por tu mensaje! Te responderemos pronto.');
    
    // Limpiar el formulario
    form.reset();
}

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de cambio de navbar en scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
});

console.log('✓ Página web cargada correctamente');

// Cargar carrito al iniciar la página
cargarCarrito();
