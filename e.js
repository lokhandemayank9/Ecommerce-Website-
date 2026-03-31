// --- Data ---
// Mock product database
const products = [
    {
        id: 1,
        name: "Sony WH-1000XM4 Wireless Headphones",
        price: 298.00,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400",
        rating: 4.8
    },
    {
        id: 2,
        name: "Minimalist Leather Backpack",
        price: 120.00,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400",
        rating: 4.5
    },
    {
        id: 3,
        name: "Apple Watch Series 9",
        price: 399.00,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=400",
        rating: 4.9
    },
    {
        id: 4,
        name: "Ceramic Coffee Mug",
        price: 24.50,
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=400",
        rating: 4.2
    },
    {
        id: 5,
        name: "Nike Air Max 270",
        price: 150.00,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400",
        rating: 4.7
    },
    {
        id: 6,
        name: "Mechanical Gaming Keyboard",
        price: 89.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400",
        rating: 4.6
    },
    {
        id: 7,
        name: "Aesthetic Desk Plant",
        price: 35.00,
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=400",
        rating: 4.4
    },
    {
        id: 8,
        name: "Classic Aviator Sunglasses",
        price: 55.00,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400",
        rating: 4.3
    }
];

// State
let cart = [];
let currentFilter = 'All';

// --- Core Functions ---

// Initialize the app
function init() {
    renderProducts(products);
    if(typeof loadCart === 'function') loadCart(); // Added safety check in case loadCart isn't fully defined yet
}

// Generate star rating HTML
function generateStars(rating) {
    let starsHtml = '';
    for(let i=1; i<=5; i++) {
        if(i <= rating) {
            starsHtml += '<i class="fa-solid fa-star text-yellow-400 text-xs"></i>';
        } else if(i - 0.5 <= rating) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke text-yellow-400 text-xs"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-yellow-400 text-xs"></i>';
        }
    }
    return starsHtml;
}

// Render products to the grid
function renderProducts(productsToRender) {
    const container = document.getElementById('product-container');
    container.innerHTML = ''; // Clear current

    productsToRender.forEach(product => {
        const productCard = `
            <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100 flex flex-col">
                <div class="relative h-64 overflow-hidden bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\'><rect width=\'400\' height=\'400\' fill=\'%23f3f4f6\'/><text x=\'50%\' y=\'50%\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-size=\'20\' fill=\'%239ca3af\'>Image not available</text></svg>'">
                    
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                        <button onclick="addToCart(${product.id})" class="bg-white text-gray-900 font-bold py-2 px-4 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition duration-300 hover:bg-primary hover:text-white flex items-center gap-2">
                            <i class="fa-solid fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                    
                    <span class="absolute top-3 left-3 bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm opacity-90">
                        ${product.category}
                    </span>
                </div>
                <div class="p-5 flex flex-col flex-grow">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-lg font-semibold text-gray-800 leading-tight">${product.name}</h3>
                    </div>
                    <div class="flex items-center gap-1 mb-3">
                        ${generateStars(product.rating)}
                        <span class="text-xs text-gray-500 ml-1">(${product.rating})</span>
                    </div>
                    <div class="mt-auto flex justify-between items-center">
                        <span class="text-xl font-bold text-gray-900">$${product.price.toFixed(2)}</span>
                        <button onclick="addToCart(${product.id})" class="md:hidden bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productCard;
    });

    if (productsToRender.length === 0) {
        container.innerHTML = `<div class="col-span-full py-12 text-center text-gray-500">No products found in this category.</div>`;
    }
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    
    // Update UI buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.innerText === category) {
            btn.classList.remove('bg-gray-200', 'text-gray-700');
            btn.classList.add('bg-primary', 'text-white');
        } else {
            btn.classList.remove('bg-primary', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        }
    });

    // Filter array
    if (category === 'All') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// --- Cart Logic ---

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} added to cart!`, 'success');
    
    // Animate badge
    const badge = document.getElementById('cart-badge');
    badge.classList.remove('scale-0');
    badge.classList.add('scale-110');
    setTimeout(() => badge.classList.remove('scale-110'), 200);
}

// Remove item or decrease quantity
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1); // Remove item if 0
        }
        updateCartUI();
    }
}

// Remove entirely
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update the cart visual interface
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartBadge = document.getElementById('cart-badge');

    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.innerText = totalItems;
    
    if (totalItems > 0) {
        cartBadge.classList.remove('scale-0');
    } else {
        cartBadge.classList.add('scale-0');
    }

    // Update items list
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-gray-400">
                <i class="fa-solid fa-box-open text-5xl mb-4"></i>
                <p>Your cart is empty</p>
                <button onclick="toggleCart()" class="mt-4 text-primary hover:underline text-sm">Continue Shopping</button>
            </div>
        `;
        cartTotalEl.innerText = "$0.00";
        return;
    }

    let itemsHtml = '';
    let totalCost = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalCost += itemTotal;

        itemsHtml += `
            <div class="flex gap-4 p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg bg-gray-100">
                <div class="flex-grow flex flex-col justify-between">
                    <div class="flex justify-between items-start">
                        <h4 class="text-sm font-semibold text-gray-800 leading-tight pr-4">${item.name}</h4>
                        <button onclick="removeItem(${item.id})" class="text-gray-400 hover:text-red-500 transition">
                            <i class="fa-solid fa-trash-can text-sm"></i>
                        </button>
                    </div>
                    <div class="flex justify-between items-center mt-2">
                        <div class="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-primary transition">-</button>
                            <span class="w-8 text-center text-sm font-medium text-gray-800">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-primary transition">+</button>
                        </div>
                        <span class="font-bold text-gray-900">$${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = itemsHtml;
    cartTotalEl.innerText = `$${totalCost.toFixed(2)}`;
}

// Toggle Sidebar visibility
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    
    // Prevent body scroll when open
    if(sidebar.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!", "error");
        return;
    }

    // Simulate processing
    showToast("Processing order...", "info");
    
    setTimeout(() => {
        cart = [];
        updateCartUI();
        toggleCart();
        
        // Show custom modal instead of alert()
        showCustomModal("Order Successful!", "Thank you for shopping at Clickcart. Your order has been placed successfully and will be shipped soon.");
    }, 1500);
}


function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    // Define colors/icons based on type
    let icon = 'fa-check-circle';
    let colorClass = 'bg-green-50 text-green-800 border-green-200';
    let iconColor = 'text-green-500';

    if (type === 'error') {
        icon = 'fa-circle-xmark';
        colorClass = 'bg-red-50 text-red-800 border-red-200';
        iconColor = 'text-red-500';
    } else if (type === 'info') {
        icon = 'fa-circle-info';
        colorClass = 'bg-blue-50 text-blue-800 border-blue-200';
        iconColor = 'text-blue-500';
    }

    toast.className = `toast flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${colorClass}`;
    toast.innerHTML = `
        <i class="fa-solid ${icon} ${iconColor} text-lg"></i>
        <span class="font-medium text-sm">${message}</span>
    `;

    container.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300); // Wait for exit animation
    }, 3000);
}

// Custom Modal (Alternative to alert)
function showCustomModal(title, text) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100] px-4 opacity-0 transition-opacity duration-300';
    
    // Create modal box
    const modal = document.createElement('div');
    modal.className = 'bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center transform scale-95 transition-transform duration-300';
    
    modal.innerHTML = `
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-check text-3xl text-green-500"></i>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-2">${title}</h3>
        <p class="text-gray-600 mb-6 text-sm leading-relaxed">${text}</p>
        <button id="close-modal-btn" class="w-full bg-primary hover:bg-secondary text-white font-bold py-3 px-4 rounded-xl transition">
            Continue Shopping
        </button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Animate in
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        modal.classList.remove('scale-95');
        modal.classList.add('scale-100');
    }, 10);

    // Close functionality
    const closeBtn = modal.querySelector('#close-modal-btn');
    const close = () => {
        overlay.classList.add('opacity-0');
        modal.classList.remove('scale-100');
        modal.classList.add('scale-95');
        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 300);
    };

    closeBtn.addEventListener('click', close);
    // Click outside to close
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
}

// Startup
window.addEventListener('DOMContentLoaded', init);