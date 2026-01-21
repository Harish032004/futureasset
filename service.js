// Services Section Scroll Animations - FIXED VERSION
document.addEventListener('DOMContentLoaded', function() {
    const servicesSection = document.querySelector('.services-section');
    const serviceCards = document.querySelectorAll('.service-card');
    const sectionHeader = document.querySelector('.section-header');
    
    if (!servicesSection) return;
    
    // Create observer for services section
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animate-in class to section header
                if (sectionHeader) {
                    sectionHeader.classList.add('animate-in');
                }
                
                // Add animate-in class to cards with delay
                serviceCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate-in');
                    }, index * 100);
                });
                
                // Create particles
                createParticles();
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Start observing
    observer.observe(servicesSection);
    
    // Create floating particles
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        particlesContainer.style.position = 'absolute';
        particlesContainer.style.top = '0';
        particlesContainer.style.left = '0';
        particlesContainer.style.width = '100%';
        particlesContainer.style.height = '100%';
        particlesContainer.style.pointerEvents = 'none';
        particlesContainer.style.zIndex = '0';
        
        servicesSection.style.position = 'relative';
        servicesSection.appendChild(particlesContainer);
        
        // Create 20 particles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // Random position
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                
                particle.style.position = 'absolute';
                particle.style.left = `${left}%`;
                particle.style.top = `${top}%`;
                
                // Random size
                const size = 2 + Math.random() * 4;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                // Random color variation
                const colors = ['#018a42', '#0242a4', '#0268c3'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = color;
                
                particlesContainer.appendChild(particle);
                
                // Trigger animation
                setTimeout(() => {
                    particle.classList.add('animate-in');
                }, 100);
                
                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 3000);
            }, i * 100);
        }
    }
    
    // FIXED: Remove the problematic card click listener that interferes with links
    // Add hover effect for cards only
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });
    
    // FIXED: Add ripple effect only on the card itself, not on links
    serviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // ONLY add ripple if clicking directly on the card, NOT on links
            if (e.target.closest('a')) {
                return; // Allow links to work normally
            }
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(1, 138, 66, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(90deg, #018a42, #0242a4)';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.3s ease';
    document.body.appendChild(progressBar);
    
    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .service-card {
            position: relative;
            overflow: hidden;
        }
        
        /* Ensure links work properly */
        .service-link {
            position: relative;
            z-index: 2;
        }
    `;
    document.head.appendChild(style);
    
    // Parallax effect for cards on scroll
    window.addEventListener('scroll', function() {
        if (!servicesSection.classList.contains('animate-in')) return;
        
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.1;
        
        serviceCards.forEach((card, index) => {
            const speed = 0.1 + (index * 0.05);
            card.style.transform = `translateY(${rate * speed}px)`;
        });
    });
    
    // Reset parallax on animation start
    const resetParallax = () => {
        serviceCards.forEach(card => {
            card.style.transform = '';
        });
    };
    
    // Listen for animation start
    servicesSection.addEventListener('animationstart', resetParallax);
    
    // FIXED: Debug function to check if links are working
    const debugLinks = () => {
        const links = document.querySelectorAll('.service-link');
        console.log('Found', links.length, 'service links');
        
        links.forEach((link, index) => {
            console.log(`Link ${index + 1}:`, {
                href: link.href,
                text: link.textContent.trim(),
                onclick: link.onclick,
                parentCard: link.closest('.service-card')
            });
            
            // Check if there's any event listener preventing navigation
            link.addEventListener('click', function(e) {
                console.log('Link clicked:', this.href);
                // Navigation should happen automatically
            });
        });
    };
    
    // Run debug on page load
    setTimeout(debugLinks, 1000);
});

// FIXED: Add a separate function to handle navigation if still not working
function ensureNavigationWorks() {
    // Force all service links to navigate normally
    document.querySelectorAll('.service-link').forEach(link => {
        // Remove any existing click handlers that might interfere
        link.replaceWith(link.cloneNode(true));
        
        // Add a clean click handler
        link.addEventListener('click', function(e) {
            console.log('Navigating to:', this.href);
            // Allow default navigation
            return true;
        });
    });
}

// Run this after DOM is loaded
document.addEventListener('DOMContentLoaded', ensureNavigationWorks);