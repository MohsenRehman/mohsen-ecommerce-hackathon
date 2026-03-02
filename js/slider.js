// Slider JavaScript
// Handles auto-slide and manual navigation

let currentSlide = 0;
let slideInterval;

document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (slides.length === 0) return;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = 'dot' + (index === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
    
    // Button events
    document.querySelector('.slider-btn.prev').addEventListener('click', prevSlide);
    document.querySelector('.slider-btn.next').addEventListener('click', nextSlide);
    
    // Start auto-slide
    startSlideTimer();
});

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
    resetSlideTimer();
}

function prevSlide() {
    showSlide(currentSlide - 1);
    resetSlideTimer();
}

function goToSlide(index) {
    showSlide(index);
    resetSlideTimer();
}

function startSlideTimer() {
    slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 3000);
}

function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
}