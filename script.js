// Product Data
const products = [
    {
        id: 1,
        name: "Professional Thinning Scissors",
        category: "scissors",
        price: 49.99,
        image: "images/scissors-1.jpg",
        description: "Perfect for texturizing and blending hair seamlessly. Made from Japanese steel."
    },
    {
        id: 2,
        name: "Precision Cutting Shears",
        category: "shears",
        price: 89.99,
        image: "images/shears-1.jpg",
        description: "Razor-sharp blades for precise cuts. Ergonomic handle design."
    },
    {
        id: 3,
        name: "Silicone Tension Rings",
        category: "rings",
        price: 9.99,
        image: "images/rings-1.jpg",
        description: "Adjust the tension of your shears for optimal performance. Pack of 5 colors."
    },
    {
        id: 4,
        name: "Leather Tool Bag",
        category: "bags",
        price: 129.99,
        image: "images/bag-1.jpg",
        description: "Premium leather bag to protect and carry your valuable tools."
    },
    {
        id: 5,
        name: "Titanium Gold Scissors",
        category: "scissors",
        price: 79.99,
        image: "images/scissors-1.jpg",
        description: "Gold-coated titanium for durability and style. 6-inch blade."
    },
    {
        id: 6,
        name: "Swivel Thumb Shears",
        category: "shears",
        price: 109.99,
        image: "images/shears-1.jpg",
        description: "Reduces wrist strain with a 360-degree rotating thumb ring."
    },
    {
        id: 7,
        name: "Protective Scissor Case",
        category: "cases",
        price: 24.99,
        image: "images/bag-1.jpg",
        description: "Hard-shell case with foam insert for single scissor protection."
    },
    {
        id: 8,
        name: "Master Barber Kit",
        category: "scissors",
        price: 199.99,
        image: "images/scissors-1.jpg",
        description: "Complete set including cutting scissors, thinning shears, and accessories."
    }
];

// State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const featuredGrid = document.getElementById('featured-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    renderFeatured();
    updateCartUI();
});

// Render Products
function renderProducts(category) {
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
        
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Render Featured (First 3 products)
function renderFeatured() {
    const featuredProducts = products.slice(0, 3);
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        featuredGrid.appendChild(productCard);
    });
}

// Create Product Card HTML
function createProductCard(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `;
    return div;
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        renderProducts(filter);
    });
});

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    openCart();
    
    // Optional: Show toast notification
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update List
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <div class="cart-item-controls">
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = '$' + total.toFixed(2);
}

// Cart Sidebar Toggle
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert('Checkout functionality would be connected to a payment gateway like Stripe or PayPal in a full implementation.');
    }
});

// Mobile Menu
function openMenu() {
    mobileMenu.classList.add('active');
    mobileMenuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

mobileMenuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
mobileMenuOverlay.addEventListener('click', closeMenu);

mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Expose functions to global scope for inline onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
