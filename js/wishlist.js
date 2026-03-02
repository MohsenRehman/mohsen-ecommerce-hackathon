// Wishlist JavaScript
// Handles add/remove wishlist items

// Toggle Wishlist
function toggleWishlist(productId) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login to use wishlist');
        window.location.href = 'login.html';
        return;
    }
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const product = products.find(p => p.id === productId);
    
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        // Remove from wishlist
        wishlist.splice(index, 1);
        alert('Removed from wishlist');
    } else {
        // Add to wishlist
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category
        });
        alert('Added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateBadgeCounts();
    
    // Refresh display if on home page
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid && typeof displayProducts === 'function') {
        displayProducts();
    }
    
    // Refresh if on product detail page
    const productDetail = document.getElementById('product-detail');
    if (productDetail && typeof displayProductDetail === 'function') {
        displayProductDetail();
    }
    
    // Refresh if on wishlist page
    const wishlistContainer = document.getElementById('wishlist-container');
    if (wishlistContainer) {
        displayWishlist();
    }
}

// Display Wishlist (for wishlist.html)
document.addEventListener('DOMContentLoaded', function() {
    const wishlistContainer = document.getElementById('wishlist-container');
    if (wishlistContainer) {
        protectPage();
        displayWishlist();
    }
});

function displayWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const container = document.getElementById('wishlist-container');
    const emptyMsg = document.getElementById('empty-wishlist');
    
    if (wishlist.length === 0) {
        container.style.display = 'none';
        emptyMsg.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    emptyMsg.style.display = 'none';
    container.innerHTML = '';
    
    wishlist.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onclick="viewProduct(${product.id})">
            <div class="product-info">
                <h3 onclick="viewProduct(${product.id})">${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist active" onclick="toggleWishlist(${product.id})">Remove</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}