// Cart JavaScript
// Handles add to cart, update quantity, remove items

// Add to Cart
function addToCart(productId) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login to add items to cart');
        window.location.href = 'login.html';
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // Check stock
        if (existingItem.quantity >= product.stock) {
            alert('Maximum stock reached!');
            return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            stock: product.stock
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadgeCounts();
    alert('Added to cart!');
}

// Display Cart (for cart.html)
document.addEventListener('DOMContentLoaded', function() {
    const cartItems = document.getElementById('cart-items');
    if (cartItems) {
        protectPage();
        displayCart();
    }
});

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-container');
    const emptyMsg = document.getElementById('empty-cart');
    const itemsContainer = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        container.style.display = 'none';
        emptyMsg.style.display = 'block';
        return;
    }
    
    container.style.display = 'block';
    emptyMsg.style.display = 'none';
    
    itemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <p>$${item.price * item.quantity}</p>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        itemsContainer.appendChild(itemEl);
    });
    
    document.getElementById('cart-total').textContent = total;
}

// Update Quantity
function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);
    
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > item.stock) {
        alert('Maximum stock reached!');
        return;
    }
    
    item.quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateBadgeCounts();
}

// Remove from Cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateBadgeCounts();
}