const products = [
    
    { 
        id: 1, 
        name: "Wireless Headphones Pro", 
        category: "electronics", 
        price: 299.99, 
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "Premium noise-cancelling headphones with superior sound quality" 
    },
    { 
        id: 2, 
        name: "Smart Watch Ultra", 
        category: "electronics", 
        price: 449.99, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        description: "Advanced fitness tracking with health monitoring features" 
    },
    { 
        id: 3, 
        name: "Bluetooth Speaker", 
        category: "electronics", 
        price: 129.99, 
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
        description: "360° surround sound with deep bass response" 
    },
    { 
        id: 4, 
        name: "4K Webcam", 
        category: "electronics", 
        price: 179.99, 
        image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=300&fit=crop",
        description: "Crystal clear video quality for professional calls" 
    },
    { 
        id: 5, 
        name: "Mechanical Keyboard", 
        category: "electronics", 
        price: 159.99, 
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
        description: "RGB backlit gaming keyboard with tactile switches" 
    },
    { 
        id: 6, 
        name: "Wireless Mouse", 
        category: "electronics", 
        price: 79.99, 
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
        description: "Ergonomic design with precision tracking" 
    },
    { 
        id: 7, 
        name: "USB-C Hub", 
        category: "electronics", 
        price: 89.99, 
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop",
        description: "Multi-port connectivity hub for all devices" 
    },
    { 
        id: 8, 
        name: "Portable SSD 1TB", 
        category: "electronics", 
        price: 199.99, 
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop",
        description: "Ultra-fast storage with rugged design" 
    },

    // Fashion (10 items)
    { 
        id: 9, 
        name: "Leather Jacket", 
        category: "fashion", 
        price: 349.99, 
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
        description: "Premium genuine leather with classic styling" 
    },
    { 
        id: 10, 
        name: "Designer Sneakers", 
        category: "fashion", 
        price: 189.99, 
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
        description: "Limited edition colorway with premium materials" 
    },
    { 
        id: 11, 
        name: "Aviator Sunglasses", 
        category: "fashion", 
        price: 159.99, 
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop",
        description: "UV protection with polarized lenses" 
    },
    { 
        id: 12, 
        name: "Slim Fit Jeans", 
        category: "fashion", 
        price: 89.99, 
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
        description: "Classic denim with comfortable stretch" 
    },
    { 
        id: 13, 
        name: "Premium T-Shirt", 
        category: "fashion", 
        price: 39.99, 
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        description: "100% organic cotton with perfect fit" 
    },
    { 
        id: 14, 
        name: "Elegant Summer Dress", 
        category: "fashion", 
        price: 129.99, 
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop",
        description: "Flowy fabric perfect for warm weather" 
    },
    { 
        id: 15, 
        name: "Floral Maxi Dress", 
        category: "fashion", 
        price: 149.99, 
        image: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400&h=300&fit=crop",
        description: "Beautiful floral pattern with comfortable fit" 
    },
    { 
        id: 16, 
        name: "Cocktail Party Dress", 
        category: "fashion", 
        price: 199.99, 
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=300&fit=crop",
        description: "Elegant design for special occasions" 
    },
    { 
        id: 17, 
        name: "Casual Midi Dress", 
        category: "fashion", 
        price: 89.99, 
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=300&fit=crop",
        description: "Versatile style for everyday wear" 
    },
    { 
        id: 18, 
        name: "Canvas Backpack", 
        category: "fashion", 
        price: 119.99, 
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        description: "Water-resistant with laptop compartment" 
    },

    // Home & Living (9 items)
    { 
        id: 19, 
        name: "Espresso Machine", 
        category: "home", 
        price: 299.99, 
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
        description: "Barista-quality coffee at home" 
    },
    { 
        id: 20, 
        name: "Velvet Throw Pillows", 
        category: "home", 
        price: 59.99, 
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=300&fit=crop",
        description: "Luxurious velvet fabric 4-pack" 
    },
    { 
        id: 21, 
        name: "Modern Wall Art", 
        category: "home", 
        price: 149.99, 
        image: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=400&h=300&fit=crop",
        description: "Abstract canvas for contemporary spaces" 
    },
    { 
        id: 22, 
        name: "LED Desk Lamp", 
        category: "home", 
        price: 89.99, 
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
        description: "Adjustable brightness with modern design" 
    },
    { 
        id: 23, 
        name: "Handwoven Area Rug", 
        category: "home", 
        price: 279.99, 
        image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=300&fit=crop",
        description: "Premium wool rug 5x7 feet" 
    },
    { 
        id: 24, 
        name: "Ceramic Plant Pots", 
        category: "home", 
        price: 44.99, 
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",
        description: "Modern minimalist design set of 3" 
    },
    { 
        id: 25, 
        name: "Chef Knife Set", 
        category: "home", 
        price: 169.99, 
        image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=300&fit=crop",
        description: "Professional-grade Japanese steel" 
    },
    { 
        id: 26, 
        name: "High-Speed Blender", 
        category: "home", 
        price: 129.99, 
        image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=300&fit=crop",
        description: "Perfect smoothies every time" 
    },
    { 
        id: 27, 
        name: "Memory Foam Pillow", 
        category: "home", 
        price: 79.99, 
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop",
        description: "Ergonomic support for better sleep" 
    },

    // Sports (5 items)
    { 
        id: 28, 
        name: "Premium Yoga Mat", 
        category: "sports", 
        price: 49.99, 
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
        description: "Extra thick non-slip surface" 
    },
    { 
        id: 29, 
        name: "Adjustable Dumbbell Set", 
        category: "sports", 
        price: 249.99, 
        image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
        description: "5-50lbs quick-adjust system" 
    },
    { 
        id: 30, 
        name: "Running Shoes", 
        category: "sports", 
        price: 139.99, 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        description: "Maximum cushioning and support" 
    },
    { 
        id: 31, 
        name: "Insulated Water Bottle", 
        category: "sports", 
        price: 29.99, 
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
        description: "Keeps drinks cold for 24 hours" 
    },
    { 
        id: 32, 
        name: "Resistance Bands Set", 
        category: "sports", 
        price: 34.99, 
        image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=300&fit=crop",
        description: "5 bands with varying resistance levels" 
    },

    // Beauty (4 items)
    { 
        id: 33, 
        name: "Luxury Skincare Set", 
        category: "beauty", 
        price: 129.99, 
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop",
        description: "Complete anti-aging routine kit" 
    },
    { 
        id: 34, 
        name: "Designer Perfume", 
        category: "beauty", 
        price: 159.99, 
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop",
        description: "Luxury fragrance 100ml" 
    },
    { 
        id: 35, 
        name: "Ionic Hair Dryer", 
        category: "beauty", 
        price: 189.99, 
        image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop",
        description: "Professional salon-quality results" 
    },
    { 
        id: 36, 
        name: "Makeup Brush Set", 
        category: "beauty", 
        price: 79.99, 
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        description: "Professional 12-piece collection" 
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    loadCart();
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);

    grid.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card" style="--card-index: ${index}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    renderProducts();
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    saveCart();
    showNotification(`${product.name} added to cart!`);
}

// Update Cart
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotalSection = document.getElementById('cartTotalSection');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p><p style="font-size: 0.9rem; margin-top: 0.5rem;">Start shopping to add items!</p></div>';
        cartTotalSection.style.display = 'none';
        return;
    }

    cartTotalSection.style.display = 'block';

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    updateTotals();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            saveCart();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCart();
    showNotification('Item removed from cart');
}

// Update Totals
function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? (subtotal > 200 ? 0 : 15.00) : 0;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 && subtotal > 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Show Notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Checkout: $${total.toFixed(2)} - Feature coming soon!`);
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart toggle
    document.getElementById('cartBtn').addEventListener('click', () => {
        document.getElementById('cartModal').classList.add('open');
        document.getElementById('cartOverlay').classList.add('open');
    });

    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => filterProducts(btn.dataset.filter));
    });

    // Nav filter links
    document.querySelectorAll('.filter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            filterProducts(link.dataset.filter);
            window.scrollTo({ top: 500, behavior: 'smooth' });
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
        }
    });
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
}

// Local Storage
function saveCart() {
    localStorage.setItem('luxeCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('luxeCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}