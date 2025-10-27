// Modern JavaScript for Tavo Fusion Restaurant Website

// Particle system for hero section
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 6 + 's';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
    }
}

// Enhanced scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger effect for cards
                if (entry.target.classList.contains('card-modern')) {
                    const cards = entry.target.parentElement.querySelectorAll('.card-modern');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Enhanced navbar scroll effect
function initNavbarEffects() {
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Enhanced mobile menu
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (!mobileMenuButton || !mobileMenu) return;
    
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenuButton.classList.toggle('active');
        
        // Add animation classes
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.style.animation = 'slideInUp 0.3s ease-out';
        }
    });
    
    // Close menu when clicking on links
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.classList.remove('active');
        });
    });
}

// Enhanced lightbox with smooth transitions
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('close-lightbox');
    
    if (!lightbox || !lightboxImg || !closeBtn) return;
    
    window.openLightbox = function(src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    closeBtn.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// Enhanced reservation form
function initReservationForm() {
    const form = document.querySelector('.reservation-form');
    const successModal = document.getElementById('success-modal');
    
    if (!form || !successModal) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<div class="loading-spinner mx-auto"></div>';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            successModal.classList.remove('hidden');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            form.reset();
        }, 2000);
    });
    
    // Close modal
    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.add('hidden');
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced menu item interactions
function initMenuInteractions() {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px) rotateX(5deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) rotateX(0deg)';
        });
    });
}

// Gallery filter functionality
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Initially hide all gallery items except interior (default active)
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (category !== 'interior') {
            item.style.display = 'none';
        } else {
            item.style.display = 'block';
        }
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-tavo-orange', 'text-white');
                btn.classList.add('bg-transparent', 'border', 'border-tavo-orange', 'text-tavo-orange');
            });
            
            this.classList.add('active', 'bg-tavo-orange', 'text-white');
            this.classList.remove('bg-transparent', 'border', 'border-tavo-orange', 'text-tavo-orange');
            
            // Filter gallery items - show only selected category
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (itemCategory === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInScale 0.5s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Hero Carousel functionality
let currentSlideIndex = 0;
const totalSlides = 3;

function changeSlide(direction) {
    const carousel = document.getElementById('hero-carousel');
    const dots = document.querySelectorAll('.carousel-dot');
    
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }
    
    carousel.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });
    
    // Trigger animations for the new slide
    triggerSlideAnimations();
}

function currentSlide(slideNumber) {
    const carousel = document.getElementById('hero-carousel');
    const dots = document.querySelectorAll('.carousel-dot');
    
    currentSlideIndex = slideNumber - 1;
    carousel.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });
    
    // Trigger animations for the new slide
    triggerSlideAnimations();
}

// Function to trigger slide animations
function triggerSlideAnimations() {
    const slides = document.querySelectorAll('.carousel-slide');
    const currentSlideElement = slides[currentSlideIndex];
    
    if (currentSlideElement) {
        const animatedElements = currentSlideElement.querySelectorAll('.animate-fadeInUp');
        
        // Reset animations
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
        });
        
        // Trigger animations with delays
        animatedElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
}

// Auto-play carousel
function autoPlayCarousel() {
    setInterval(() => {
        changeSlide(1);
    }, 5000); // Change slide every 5 seconds
}

// Professional Loading Animation
function showLoadingScreen() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-logo">T</div>
        <div class="loading-text">Tavo Fusion</div>
        <div class="loading-progress">
            <div class="loading-bar" id="loading-bar"></div>
        </div>
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Simulate loading progress
    let progress = 0;
    const loadingBar = document.getElementById('loading-bar');
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loadingOverlay.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(loadingOverlay);
                }, 500);
            }, 500);
        }
        loadingBar.style.width = progress + '%';
    }, 100);
}

// Enhanced Dynamic Effects
function createFloatingSpices() {
    const heroSection = document.getElementById('home');
    
    for (let i = 0; i < 8; i++) {
        const spice = document.createElement('div');
        spice.className = 'floating-spice';
        spice.style.left = Math.random() * 100 + '%';
        spice.style.top = Math.random() * 100 + '%';
        spice.style.animationDelay = Math.random() * 5 + 's';
        spice.style.animationDuration = (Math.random() * 10 + 8) + 's';
        heroSection.appendChild(spice);
    }
}

// WhatsApp Popup functionality
function showWhatsAppPopup() {
    const popup = document.getElementById('whatsapp-popup');
    
    // Show popup
    popup.classList.remove('hidden');
    popup.classList.add('show');
    
    // Hide popup after 5 seconds
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 300); // Wait for transition to complete
    }, 5000);
}

// Initialize all functions when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            showLoadingScreen();
            createParticles();
            createFloatingSpices();
            autoPlayCarousel();
            initScrollAnimations();
            initNavbarEffects();
            initMobileMenu();
            initLightbox();
            initReservationForm();
            initSmoothScrolling();
            initMenuInteractions();
            initGalleryFilter();
            
            // Initialize carousel animations
            triggerSlideAnimations();
            
            // Add loading animation
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease-in-out';
                document.body.style.opacity = '1';
            }, 100);
        });

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations can be added here
}, 16)); // ~60fps

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-float {
        animation: float 3s ease-in-out infinite;
    }
    
    .animate-glow {
        animation: glow 2s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

