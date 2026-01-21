// FIX: Updated JavaScript for counter animations and scroll animations
document.addEventListener('DOMContentLoaded', function() {
    // Set current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize animations
    initScrollAnimations();
    initCounterAnimations();
});

function initScrollAnimations() {
    // Observer for all animated elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    // Observe all elements that need animation
    const elementsToAnimate = [
        '.hero-title', '.hero-subtitle', '.hero-description', '.hero-cta', '.hero-stats',
        '.feature-item', '.step', '.visual-card',
        '.benefit-card', '.expertise-item', '.timeline-step', '.trust-item',
        '.cta-content h2', '.cta-content p', '.btn-large', '.cta-note'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            observer.observe(element);
        });
    });
    
    // Special observer for sections
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.2
    });
    
    // Observe sections
    document.querySelectorAll('.explanation-section, .benefits-section, .why-choose-section, .cta-section')
        .forEach(section => {
            sectionObserver.observe(section);
        });
}

function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number, .trust-number');
    
    counters.forEach(counter => {
        const updateCounter = () => {
            const target = counter.textContent.trim();
            
            // Remove any non-numeric characters and convert
            let targetNum = 0;
            
            if (target.includes('+')) {
                targetNum = parseInt(target.replace('+', '').replace('₹', '').replace('Cr', '')) || 0;
            } else {
                targetNum = parseInt(target) || 0;
            }
            
            if (isNaN(targetNum)) {
                console.warn('Invalid counter value:', target);
                return;
            }
            
            const increment = targetNum / 100;
            let count = 0;
            
            const timer = setInterval(() => {
                count += increment;
                if (count >= targetNum) {
                    counter.textContent = target; // Restore original text with symbols
                    clearInterval(timer);
                } else {
                    // Format based on original text
                    if (target.includes('₹') && target.includes('Cr')) {
                        counter.textContent = `₹${Math.floor(count)}Cr+`;
                    } else if (target.includes('₹')) {
                        counter.textContent = `₹${Math.floor(count)}+`;
                    } else {
                        counter.textContent = `${Math.floor(count)}+`;
                    }
                }
            }, 20);
        };
        
        // Start counter when element is in view
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(updateCounter, 300); // Small delay for visual effect
                    counterObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '50px'
        });
        
        counterObserver.observe(counter);
    });
}

// FIX: Mobile menu toggle (if not already in main script)
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.mutual-funds-hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        hero.style.transform = `translate3d(0px, ${rate}px, 0px)`;
    }
});

// Add hover effect to cards
document.querySelectorAll('.benefit-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('animate-in')) {
            card.style.transform = 'translateY(0)';
        }
    });
});