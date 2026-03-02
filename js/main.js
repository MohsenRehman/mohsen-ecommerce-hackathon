// Main JavaScript File
// Handles theme toggle, navigation, and common functions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initTheme();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Update auth UI
    updateAuthUI();
    
    // Update badge counts
    updateBadgeCounts();
});

// Theme Toggle
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggle.textContent = '☀️';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggle.textContent = '🌙';
            }
        });
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// Update Navigation Auth UI
function updateAuthUI() {
    const authSection = document.getElementById('auth-section');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (authSection) {
        if (currentUser) {
            authSection.innerHTML = `
                <span>Hello, ${currentUser.name}</span>
                <button class="btn-logout" onclick="logout()">Logout</button>
            `;
        } else {
            authSection.innerHTML = `<a href="login.html" class="btn-login">Login</a>`;
        }
    }
}

// Logout Function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Update Cart and Wishlist Badges
function updateBadgeCounts() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    const cartCount = document.getElementById('cart-count');
    const wishlistCount = document.getElementById('wishlist-count');
    
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
    
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}

// Protect Pages (require login)
function protectPage() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
    }
}