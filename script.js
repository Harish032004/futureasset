// Add this JavaScript for animations
document.addEventListener('DOMContentLoaded', function() {
    // Scroll animation for elements
    function animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Initial animation on load
    setTimeout(() => {
        document.querySelector('.hero-title')?.classList.add('visible');
        setTimeout(() => {
            document.querySelector('.hero-subtitle')?.classList.add('visible');
            setTimeout(() => {
                document.querySelector('.hero-actions')?.classList.add('visible');
                setTimeout(() => {
                    document.querySelector('.trust-indicators')?.classList.add('visible');
                    document.querySelector('.trust-badge')?.classList.add('visible');
                }, 200);
            }, 200);
        }, 300);
    }, 500);
    
    // Scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check
});

// Footer JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in copyright
    const currentYear = document.getElementById('currentYear');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
    
    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Create floating elements
    function createFloatingElements() {
        const footer = document.querySelector('.footer-section');
        if (!footer) return;
        
        // Create floating elements
        for (let i = 0; i < 2; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            footer.appendChild(element);
        }
    }
    
    createFloatingElements();
    
    // Animate footer columns on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const footerObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const columns = entry.target.querySelectorAll('.footer-col');
                columns.forEach((col, index) => {
                    setTimeout(() => {
                        col.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    }, index * 100);
                });
                footerObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const footerSection = document.querySelector('.footer-section');
    if (footerSection) {
        footerObserver.observe(footerSection);
    }
    
    // Add hover effect to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add ripple effect to footer links
    const footerLinks = document.querySelectorAll('.footer-col a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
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
                z-index: 0;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // Add ripple animation style
    if (!document.querySelector('#footer-ripple-style')) {
        const style = document.createElement('style');
        style.id = 'footer-ripple-style';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});