// Products JavaScript
// Handles product display, filtering, search, and pagination

// Sample Products Data with Working Images
const products = [
    {
        id: 1, 
        name: "Smart Watch", 
        price: 5000, 
        category: "Electronics", 
        rating: 4.5, 
        stock: 10, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop"
    },
    {
        id: 2, 
        name: "Running Shoes", 
        price: 3500, 
        category: "Shoes", 
        rating: 4.2, 
        stock: 8, 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
    },
    {
        id: 3, 
        name: "Laptop Bag", 
        price: 2500, 
        category: "Accessories", 
        rating: 4.0, 
        stock: 15, 
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop"
    },
    {
        id: 4, 
        name: "Wireless Earbuds", 
        price: 4500, 
        category: "Electronics", 
        rating: 4.7, 
        stock: 5, 
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop"
    },
    {
        id: 5, 
        name: "Casual T-Shirt", 
        price: 1200, 
        category: "Clothing", 
        rating: 4.3, 
        stock: 20, 
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop"
    },
    {
        id: 6, 
        name: "Sports Shoes", 
        price: 4200, 
        category: "Shoes", 
        rating: 4.4, 
        stock: 12, 
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop"
    },
    {
        id: 7, 
        name: "Smartphone", 
        price: 25000, 
        category: "Electronics", 
        rating: 4.8, 
        stock: 7, 
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"
    },
    {
        id: 8, 
        name: "Jeans", 
        price: 2800, 
        category: "Clothing", 
        rating: 4.1, 
        stock: 18, 
        image: "https://images.unsplash.com/photo-1542272604-787c3839105e?w=400&h=300&fit=crop"
    },
    {
        id: 9, 
        name: "Backpack", 
        price: 3200, 
        category: "Accessories", 
        rating: 4.6, 
        stock: 9, 
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop"
    },
    {
        id: 10, 
        name: "Tablet", 
        price: 18000, 
        category: "Electronics", 
        rating: 4.5, 
        stock: 6, 
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop"
    },
    {
        id: 11, 
        name: "Formal Shoes", 
        price: 5500, 
        category: "Shoes", 
        rating: 4.3, 
        stock: 11, 
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop"
    },
    {
        id: 12, 
        name: "Jacket", 
        price: 6500, 
        category: "Clothing", 
        rating: 4.4, 
        stock: 14, 
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop"
    }
];

// Rest of the file remains the same...
// Pagination Variables
let currentPage = 1;
const itemsPerPage = 6;
let filteredProducts = [...products];

document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the home page
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        displayProducts();
        setupFilters();
    }
    
    // Check if we're on product detail page
    const productDetail = document.getElementById('product-detail');
    if (productDetail) {
        displayProductDetail();
    }
});

// Display Products
function displayProducts() {
    const grid = document.getElementById('products-grid');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageProducts = filteredProducts.slice(start, end);
    
    grid.innerHTML = '';
    
    pageProducts.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
    
    setupPagination();
}

// Create Product Card
function createProductCard(product) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}'" onclick="viewProduct(${product.id})">
        <div class="product-info">
            <h3 onclick="viewProduct(${product.id})">${product.name}</h3>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} ${product.rating}</div>
            <div class="product-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn-wishlist ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                    ${isInWishlist ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
    `;
    return card;
}

// Setup Filters
function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    function applyFilters() {
        let result = [...products];
        
        // Search filter
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            result = result.filter(p => p.name.toLowerCase().includes(searchTerm));
        }
        
        // Category filter
        const category = categoryFilter.value;
        if (category !== 'all') {
            result = result.filter(p => p.category === category);
        }
        
        // Sort filter
        const sort = sortFilter.value;
        if (sort === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        }
        
        filteredProducts = result;
        currentPage = 1;
        displayProducts();
    }
    
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (sortFilter) sortFilter.addEventListener('change', applyFilters);
}

// Setup Pagination
function setupPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Previous button
    html += `<button class="page-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>Previous</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    html += `<button class="page-btn" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;
    
    pagination.innerHTML = html;
}

// Change Page
function changePage(page) {
    currentPage = page;
    displayProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// View Product Detail
function viewProduct(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

// Display Product Detail
function displayProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('product-detail').innerHTML = '<p>Product not found</p>';
        return;
    }
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    document.getElementById('product-detail').innerHTML = `
        <div class="product-detail-container">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/600x400?text=${encodeURIComponent(product.name)}'">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <div class="detail-price">$${product.price}</div>
                <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} ${product.rating}</div>
                <p class="detail-description">
                    This is a high-quality ${product.name} from the ${product.category} category. 
                    It has a rating of ${product.rating} stars and ${product.stock} items in stock.
                </p>
                <div class="detail-stock">In Stock: ${product.stock} items</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                        ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
            </div>
        </div>
    `;
}