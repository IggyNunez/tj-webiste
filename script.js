// ================================
// LOVELY DARK & DEEP - OPTIMIZED JS
// Buttery Smooth Performance
// ================================

// ================================
// SMOOTH ANCHOR NAVIGATION
// ================================

function setupSmoothNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ================================
// NAVIGATION SCROLL EFFECT + BACKGROUND FADE
// ================================

function handleNavScroll() {
    const nav = document.getElementById('mainNav');
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;
                const windowHeight = window.innerHeight;
                
                // Update navigation
                if (currentScroll > 100) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
                
                // Repeating fade pattern - every 2 viewport heights
                const cycleLength = windowHeight * 2; // Complete fade cycle every 2vh
                const scrollPosition = currentScroll % cycleLength; // Position within current cycle
                const halfCycle = cycleLength / 2;
                
                let overlayOpacity = 0;
                
                if (scrollPosition <= halfCycle) {
                    // First half: fade out forest (show night sky)
                    const fadeProgress = scrollPosition / halfCycle;
                    overlayOpacity = fadeProgress * 0.9; // Max 90%
                } else {
                    // Second half: fade in forest (hide night sky)
                    const fadeProgress = (scrollPosition - halfCycle) / halfCycle;
                    overlayOpacity = 0.9 * (1 - fadeProgress);
                }
                
                // Apply the overlay opacity to body::before
                document.body.style.setProperty('--body-overlay-opacity', overlayOpacity);
                
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ================================
// ENHANCED BOOK COVER 3D EFFECT
// ================================

function enhanceBookCovers() {
    // Only on desktop
    if (window.innerWidth < 1024) return;
    
    const bookDisplays = document.querySelectorAll('.book-cover-display, .book-hero-display');
    
    bookDisplays.forEach(display => {
        const bookImage = display.querySelector('img');
        if (!bookImage) return;
        
        display.addEventListener('mousemove', (e) => {
            const rect = display.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 15;
            const rotateX = (centerY - y) / 15;
            
            bookImage.style.transform = `
                perspective(1000px) 
                rotateY(${rotateY}deg) 
                rotateX(${rotateX}deg) 
                scale(1.05)
            `;
        });
        
        display.addEventListener('mouseleave', () => {
            bookImage.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
    });
}

// ================================
// WORLD CARD INTERACTIONS
// ================================

function setupWorldCards() {
    const worldCards = document.querySelectorAll('.world-card');
    
    worldCards.forEach(card => {
        let isFlipped = false;
        
        // Mobile: Simple tap to flip
        if (window.innerWidth <= 768) {
            card.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const inner = this.querySelector('.world-card-inner');
                if (!inner) return;
                
                isFlipped = !isFlipped;
                
                if (isFlipped) {
                    inner.style.transform = 'rotateY(180deg)';
                } else {
                    inner.style.transform = 'rotateY(0deg)';
                }
            });
        }
        // Desktop: Hover handled by CSS
    });
}

// ================================
// INITIALIZE EVERYTHING
// ================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Lovely Dark & Deep - Initialized!');
    
    // Mobile optimizations
    if (window.innerWidth < 768) {
        optimizeForMobile();
    }
    
    // Core functionality
    setupSmoothNavigation();
    handleNavScroll();
    
    // Interactive elements (desktop only)
    if (window.innerWidth >= 1024) {
        enhanceBookCovers();
    }
    
    setupWorldCards();
    
    console.log('🌙 Ready!');
});

// ================================
// MOBILE APP OPTIMIZATIONS
// ================================

function optimizeForMobile() {
    // Add hamburger menu
    setupMobileMenu();
    
    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });
    
    console.log('📱 Mobile optimizations applied!');
}

// ================================
// MOBILE MENU SETUP
// ================================

function setupMobileMenu() {
    const nav = document.querySelector('.nav-content');
    if (!nav) return;
    
    // Check if hamburger already exists
    if (document.querySelector('.mobile-menu-toggle')) return;
    
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'mobile-menu-toggle';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    hamburger.innerHTML = `
        <div class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    document.body.appendChild(overlay);
    
    // Add hamburger to nav
    nav.appendChild(hamburger);
    
    // Get nav links
    const navLinks = document.querySelector('.nav-links');
    const links = navLinks.querySelectorAll('.nav-link');
    
    // Toggle menu function
    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : '';
    }
    
    // Close menu function
    function closeMenu() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Event listeners
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });
    
    overlay.addEventListener('click', (e) => {
        e.preventDefault();
        closeMenu();
    });
    
    // Handle mobile menu link clicks
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = link.getAttribute('href');
            
            // Close the menu first
            closeMenu();
            
            // Then scroll to the target after menu close animation
            setTimeout(() => {
                if (targetId && targetId.startsWith('#')) {
                    const target = document.querySelector(targetId);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            }, 300);
        });
    });
    
    console.log('🍔 Mobile menu ready!');
}

// ================================
// RESIZE HANDLER
// ================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu if resizing to desktop
        if (window.innerWidth >= 768) {
            const hamburger = document.querySelector('.mobile-menu-toggle');
            const navLinks = document.querySelector('.nav-links');
            const overlay = document.querySelector('.mobile-menu-overlay');
            
            if (hamburger) hamburger.classList.remove('active');
            if (navLinks) navLinks.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 250);
});
