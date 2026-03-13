// ==================== DATOS DE PRODUCTOS CON IMÁGENES ====================
const products = [
    // Electrónica
    { id: 1, name: 'Smartphone Galaxy S23', price: 799, category: 'electronics', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Laptop Dell XPS 13', price: 1299, category: 'electronics', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Auriculares Sony', price: 349, category: 'electronics', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Smartwatch Apple', price: 499, category: 'electronics', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    // Ropa
    { id: 5, name: 'Camiseta algodón', price: 25, category: 'clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Jeans ajustados', price: 45, category: 'clothing', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 7, name: 'Chaqueta cuero', price: 120, category: 'clothing', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 8, name: 'Zapatillas Nike', price: 85, category: 'clothing', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    // Hogar
    { id: 9, name: 'Lámpara LED', price: 35, category: 'home', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 10, name: 'Sábanas 300 hilos', price: 50, category: 'home', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 12, name: 'Planta monstera', price: 25, category: 'home', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
];

// ==================== DATOS DE OFERTAS ====================
const ofertas = [
    { id: 101, name: 'Smartphone Galaxy', price: 799, oferta: 599, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 102, name: 'Auriculares Sony', price: 349, oferta: 249, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 103, name: 'Zapatillas Nike', price: 85, oferta: 65, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 104, name: 'Lámpara LED', price: 35, oferta: 25, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
];

// ==================== ESTADO GLOBAL ====================
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let searchTerm = '';

// ==================== REFERENCIAS DOM ====================
const authContainer = document.getElementById('auth-container');
const productList = document.getElementById('product-list');
const ofertasGrid = document.getElementById('ofertas-grid');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalDiv = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');
const clearCartBtn = document.getElementById('clear-cart-btn');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const toggleCartBtn = document.getElementById('toggle-cart');
const cartBody = document.getElementById('cart-body');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const toastContainer = document.getElementById('toast-container');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const contactForm = document.getElementById('contact-form');

// ==================== FUNCIONES DE AUTENTICACIÓN ====================
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;

    if (!name || !email || !password) {
        showToast('Todos los campos son obligatorios', 'error');
        return;
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        showToast('El correo ya está registrado', 'error');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);
    showToast('Registro exitoso. Ahora inicia sesión', 'success');
    closeModal('register-modal');
    openModal('login-modal');
    document.getElementById('register-form').reset();
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showToast('Credenciales incorrectas', 'error');
        return;
    }

    currentUser = { name: user.name, email: user.email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    renderAuthSection();
    renderFilteredProducts();
    renderCart();
    renderOfertas();
    showToast(`Bienvenido, ${user.name}`, 'success');
    closeModal('login-modal');
    document.getElementById('login-form').reset();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    renderAuthSection();
    renderFilteredProducts();
    renderCart();
    renderOfertas();
    showToast('Sesión cerrada', 'info');
}

function renderAuthSection() {
    if (currentUser) {
        authContainer.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user-circle"></i> ${currentUser.name}
            </div>
            <button class="btn-logout" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Cerrar sesión</button>
        `;
    } else {
        authContainer.innerHTML = `
            <button class="btn-login" onclick="openModal('login-modal')"><i class="fas fa-sign-in-alt"></i> Iniciar sesión</button>
            <button class="btn-register" onclick="openModal('register-modal')"><i class="fas fa-user-plus"></i> Registrarse</button>
        `;
    }
}

// ==================== FUNCIONES DE OFERTAS ====================
function renderOfertas() {
    if (!currentUser) {
        ofertasGrid.innerHTML = `<div class="message">Inicia sesión para ver las ofertas.</div>`;
        return;
    }
    ofertasGrid.innerHTML = ofertas.map(o => `
        <div class="oferta-card">
            <span class="oferta-badge">-${Math.round((1 - o.oferta/o.price)*100)}%</span>
            <img src="${o.image}" alt="${o.name}" loading="lazy">
            <div class="oferta-info">
                <h3>${o.name}</h3>
                <div class="oferta-precio">
                    <span class="precio-original">$${o.price}</span>
                    <span class="precio-oferta">$${o.oferta}</span>
                </div>
                <button class="btn-primary" onclick="addToCart(${o.id}, true)"><i class="fas fa-cart-plus"></i> Añadir</button>
            </div>
        </div>
    `).join('');
}

// ==================== FUNCIONES DE FILTRO Y BÚSQUEDA ====================
function setFilter(category) {
    currentFilter = category;
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderFilteredProducts();
}

function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase();
    renderFilteredProducts();
}

function renderFilteredProducts() {
    if (!currentUser) {
        productList.innerHTML = `<div class="message"><i class="fas fa-lock"></i> Inicia sesión para ver los productos.</div>`;
        return;
    }

    let filtered = products;
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    if (searchTerm) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
    }

    if (filtered.length === 0) {
        productList.innerHTML = `<div class="message"><i class="fas fa-box-open"></i> No hay productos que coincidan.</div>`;
        return;
    }

    productList.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-category">${product.category}</div>
                <div class="product-price">$${product.price}</div>
                <button onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Añadir al carrito
                </button>
            </div>
        </div>
    `).join('');
}

// ==================== FUNCIONES DEL CARRITO ====================
function addToCart(productId, isOferta = false) {
    if (!currentUser) {
        showToast('Debes iniciar sesión para comprar', 'error');
        return;
    }
    let product;
    if (isOferta) {
        product = ofertas.find(o => o.id === productId);
        if (product) {
            product = { ...product, price: product.oferta, name: product.name, image: product.image };
        }
    } else {
        product = products.find(p => p.id === productId);
    }
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
        showToast(`Otra unidad de ${product.name} añadida`, 'success');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} añadido al carrito`, 'success');
    }
    updateCartStorage();
    renderCart();
}

function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCartStorage();
    renderCart();
    showToast(`${product.name} eliminado del carrito`, 'info');
}

function clearCart() {
    if (cart.length === 0) {
        showToast('El carrito ya está vacío', 'info');
        return;
    }
    cart = [];
    updateCartStorage();
    renderCart();
    showToast('Carrito vaciado', 'warning');
}

function updateCartStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    if (!currentUser) {
        cartItemsDiv.innerHTML = `<div class="cart-message">Inicia sesión para ver tu carrito.</div>`;
        cartTotalDiv.innerHTML = '';
        cartCountSpan.textContent = '0';
        return;
    }

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `<div class="cart-message">Tu carrito está vacío.</div>`;
        cartTotalDiv.innerHTML = '';
        cartCountSpan.textContent = '0';
        return;
    }

    let total = 0;
    let count = 0;
    const itemsHtml = cart.map(item => {
        total += item.price * item.quantity;
        count += item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price} x ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    <span>${item.quantity}</span>
                    <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        `;
    }).join('');

    cartItemsDiv.innerHTML = itemsHtml;
    cartTotalDiv.innerHTML = `Total: $${total}`;
    cartCountSpan.textContent = count;
}

// ==================== CONTACTO ====================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    // Simulación de envío
    showToast(`Gracias ${name}, tu mensaje ha sido enviado. Te responderemos a ${email}`, 'success');
    contactForm.reset();
});

// ==================== TOAST ====================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ==================== MODALES ====================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
};

// ==================== CARRITO TOGGLE ====================
toggleCartBtn.addEventListener('click', () => {
    cartBody.classList.toggle('collapsed');
    const icon = toggleCartBtn.querySelector('i');
    icon.classList.toggle('fa-chevron-up');
    icon.classList.toggle('fa-chevron-down');
});

// ==================== MENÚ MÓVIL ====================
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// ==================== NAVEGACIÓN ACTIVA ====================
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.querySelectorAll('a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// ==================== INICIALIZACIÓN ====================
searchInput.addEventListener('input', handleSearch);
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => setFilter(btn.dataset.category));
});
clearCartBtn.addEventListener('click', clearCart);

// Hacer funciones globales
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.logout = logout;
window.openModal = openModal;
window.closeModal = closeModal;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;

// Render inicial
renderAuthSection();
renderFilteredProducts();
renderCart();
renderOfertas();

if (currentUser) {
    showToast(`Hola ${currentUser.name}`, 'success');
}