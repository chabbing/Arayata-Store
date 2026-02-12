/* =================================
   ARAYATA-STORE JAVASCRIPT
   E-Commerce Functionality
   ================================= */

// ==================== PRODUCT DATA ====================
const products = [
    // Vegetables
    { id: 1, name: "Fresh Tomatoes", price: 45, category: "vegetables", image: "products/tomatoes.jpg", featured: true },
    { id: 2, name: "Crispy Lettuce", price: 35, category: "vegetables", image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=400&fit=crop", featured: true },
    { id: 3, name: "Sweet Carrots", price: 40, category: "vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop", featured: false },
    { id: 4, name: "Fresh Cabbage", price: 30, category: "vegetables", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&h=400&fit=crop", featured: false },
    { id: 5, name: "Green Broccoli", price: 55, category: "vegetables", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop", featured: false },
    { id: 6, name: "Bell Peppers", price: 60, category: "vegetables", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop", featured: true },
    { id: 7, name: "Fresh Potatoes", price: 25, category: "vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop", featured: false },
    { id: 8, name: "Sweet Corn", price: 50, category: "vegetables", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=400&fit=crop", featured: false },
    { id: 9, name: "Fresh Eggplant", price: 35, category: "vegetables", image: "https://images.unsplash.com/photo-1659261200833-ec8761558af7?w=400&h=400&fit=crop", featured: false },
    { id: 10, name: "Green Beans", price: 45, category: "vegetables", image: "https://i.pinimg.com/736x/29/25/38/292538ebbc921ac87959c64d9f70003d.jpg", featured: false },
    
    // Fish
    { id: 11, name: "Fresh Bangus", price: 180, category: "fish", image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=400&fit=crop", featured: true },
    { id: 12, name: "Premium Tuna", price: 350, category: "fish", image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400&h=400&fit=crop", featured: false },
    { id: 13, name: "Fresh Tilapia", price: 150, category: "fish", image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=400&h=400&fit=crop", featured: true },
    { id: 14, name: "Salmon Fillet", price: 450, category: "fish", image: "products/salmon.jpg", featured: false },
    { id: 15, name: "Fresh Shrimp", price: 280, category: "fish", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=400&fit=crop", featured: true },
    { id: 16, name: "Squid Fresh", price: 220, category: "fish", image: "products/squid.jpg", featured: false },
    { id: 17, name: "Fresh Crab", price: 300, category: "fish", image: "products/fresh crab.jpg", featured: false },
    { id: 18, name: "Mussels", price: 180, category: "fish", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop", featured: false },
    
    // Meat
    { id: 19, name: "Chicken Breast", price: 180, category: "meat", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop", featured: true },
    { id: 20, name: "Pork Chops", price: 220, category: "meat", image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400&h=400&fit=crop", featured: true },
    { id: 21, name: "Beef Steak", price: 350, category: "meat", image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=400&fit=crop", featured: false },
    { id: 22, name: "Ground Pork", price: 190, category: "meat", image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=400&fit=crop", featured: false },
    { id: 23, name: "Chicken Wings", price: 160, category: "meat", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=400&fit=crop", featured: false },
    { id: 24, name: "Pork Belly", price: 240, category: "meat", image: "https://images.unsplash.com/photo-1551731409-43eb3e517a1a?w=400&h=400&fit=crop", featured: true },
    { id: 25, name: "Beef Ribs", price: 380, category: "meat", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop", featured: false },
    { id: 26, name: "Whole Chicken", price: 200, category: "meat", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop", featured: false },
    
    // Grocery
    { id: 27, name: "Fresh Eggs", price: 120, category: "grocery", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop", featured: true },
    { id: 28, name: "White Rice 1kg", price: 55, category: "grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop", featured: false },
    { id: 29, name: "Cooking Oil", price: 85, category: "grocery", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop", featured: false },
    { id: 30, name: "Soy Sauce", price: 45, category: "grocery", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&h=400&fit=crop", featured: false },
    { id: 31, name: "White Sugar 1kg", price: 60, category: "grocery", image: "products/white sugar.jpg", featured: false },
    { id: 32, name: "Salt", price: 15, category: "grocery", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&h=400&fit=crop", featured: false },
    { id: 33, name: "Fresh Milk", price: 95, category: "grocery", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop", featured: true },
    { id: 34, name: "Bread Loaf", price: 55, category: "grocery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop", featured: false },
];

// ==================== CART MANAGEMENT ====================
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('arayata-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('arayata-cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart! 🛒`);
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartUI();
}

// Remove item from cart
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    if (item) {
        showNotification(`${item.name} removed from cart`);
    }
}

// Calculate total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const totalAmount = document.getElementById('totalAmount');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    
    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-icon">🛍️</div>
                    <p>Your cart is empty</p>
                    <p class="empty-subtitle">Add some fresh items!</p>
                    <a href="products.html" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            if (cartFooter) cartFooter.style.display = 'none';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₱${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="qty-display">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `).join('');
            
            if (cartFooter) cartFooter.style.display = 'block';
            if (totalAmount) {
                totalAmount.textContent = `₱${calculateTotal().toFixed(2)}`;
            }
        }
    }
}

// ==================== PRODUCT DISPLAY ====================
function displayProducts(containerId, productsToShow) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (productsToShow.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <div style="font-size: 80px; margin-bottom: 20px;">🔍</div>
                <h3 style="font-size: 24px; margin-bottom: 10px;">No products found</h3>
                <p style="color: var(--dark-gray);">Try searching for something else</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">
                <span class="product-category">${product.category}</span>
            </div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">₱${product.price.toFixed(2)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Add to Cart 🛒
            </button>
        </div>
    `).join('');
}

// ==================== FILTERING & SEARCH ====================
let currentCategory = 'all';
let currentSearchTerm = '';

function filterProducts() {
    let filtered = products;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(currentSearchTerm.toLowerCase())
        );
    }
    
    // Update product count if on products page
    const productCount = document.getElementById('productCount');
    if (productCount) {
        const categoryText = currentCategory === 'all' ? 'all' : currentCategory;
        productCount.textContent = `Showing ${filtered.length} ${categoryText} product${filtered.length !== 1 ? 's' : ''}`;
    }
    
    // Display products
    const productsGrid = document.getElementById('allProductsGrid');
    if (productsGrid) {
        displayProducts('allProductsGrid', filtered);
    }
}

function setupFilters() {
    // Category filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            filterProducts();
        });
    });
    
    // Search functionality - Home page
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearchTerm = e.target.value;
            const featuredProducts = products.filter(p => p.featured);
            let filtered = featuredProducts;
            
            if (currentCategory !== 'all') {
                filtered = filtered.filter(p => p.category === currentCategory);
            }
            
            if (currentSearchTerm) {
                filtered = products.filter(p => 
                    p.name.toLowerCase().includes(currentSearchTerm.toLowerCase())
                );
            }
            
            displayProducts('productsGrid', filtered);
        });
    }
    
    // Search functionality - Products page
    const productSearch = document.getElementById('productSearch');
    if (productSearch) {
        productSearch.addEventListener('input', function(e) {
            currentSearchTerm = e.target.value;
            filterProducts();
        });
    }
}

// ==================== CART SIDEBAR ====================
function setupCartSidebar() {
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartToggle) {
        cartToggle.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    function closeCartSidebar() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
}

// ==================== CHECKOUT ====================
function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            const total = calculateTotal();
            const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            // Show checkout confirmation
            const confirmed = confirm(
                `🎉 Checkout Summary\n\n` +
                `Total Items: ${itemCount}\n` +
                `Total Amount: ₱${total.toFixed(2)}\n\n` +
                `Proceed to checkout?`
            );
            
            if (confirmed) {
                // Simulate order placement
                showNotification('Order placed successfully! 🎉 Thank you for shopping with us!');
                
                // Clear cart
                cart = [];
                saveCart();
                updateCartUI();
                
                // Close cart sidebar
                document.getElementById('cartSidebar').classList.remove('active');
                document.getElementById('cartOverlay').classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, var(--primary-mint), var(--accent-green))' : 'var(--accent-coral)'};
        color: ${type === 'success' ? 'var(--text-dark)' : 'var(--white)'};
        padding: 16px 24px;
        border-radius: 50px;
        box-shadow: var(--shadow-lg);
        z-index: 10001;
        font-weight: 600;
        animation: slideInRight 0.5s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== MOBILE MENU ====================
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
        
        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.textContent = '☰';
            });
        });
    }
}

// ==================== CONTACT FORM ====================
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Validate name
        if (name.length < 2) {
            document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }
        
        // Validate subject
        if (!subject) {
            document.getElementById('subjectError').textContent = 'Please select a subject';
            isValid = false;
        }
        
        // Validate message
        if (message.length < 10) {
            document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
            isValid = false;
        }
        
        if (isValid) {
            // Hide form, show success message
            contactForm.style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';
            
            // Reset form after 5 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('formSuccess').style.display = 'none';
            }, 5000);
        }
    });
}

// ==================== SCROLL ANIMATIONS ====================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animate');
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.feature-card, .product-card, .value-card, .reason-item, .team-card, .faq-item').forEach(el => {
        observer.observe(el);
    });
}

// ==================== STICKY NAVBAR ====================
function setupStickyNav() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(255, 181, 216, 0.15)';
        }
        
        lastScroll = currentScroll;
    });
}

// ==================== LOADING ANIMATION ====================
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    }
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from storage
    loadCart();
    
    // Setup cart sidebar
    setupCartSidebar();
    
    // Setup checkout
    setupCheckout();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup sticky navbar
    setupStickyNav();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Hide loader
    hideLoader();
    
    // Page-specific initializations
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        // Home page - display featured products
        const featuredProducts = products.filter(p => p.featured);
        displayProducts('productsGrid', featuredProducts);
        setupFilters();
    } else if (currentPage === 'products.html') {
        // Products page - display all products
        displayProducts('allProductsGrid', products);
        setupFilters();
        filterProducts();
    } else if (currentPage === 'contact.html') {
        // Contact page - setup form validation
        setupContactForm();
    }
    
    // Update cart UI on page load
    updateCartUI();
});

// Make functions globally accessible
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;