
// Premium Loader Functionality
(function() {
    'use strict';
    
    const loader = document.getElementById('premiumLoader');
    const body = document.body;
    const percentageNumber = document.querySelector('.percentage-number');
    
    // Initialize loader
    function initPremiumLoader() {
        if (!loader) return;
        
        // Add active class to body
        body.classList.add('premium-loader-active');
        
        // Start progress animation
        startProgressAnimation();
        
        // Set up page load detection
        setupPageLoadDetection();
        
        // Add scroll prevention
        addScrollPrevention();
    }
    
    // Animate progress percentage
    function startProgressAnimation() {
        if (!percentageNumber) return;
        
        let progress = 0;
        const interval = setInterval(() => {
            // Simulate realistic loading progress
            if (progress < 90) {
                progress += Math.random() * 10;
                if (progress > 90) progress = 90;
            }
            
            percentageNumber.textContent = Math.floor(progress);
            
            // Stop at 90% - final 10% will come from actual page load
            if (progress >= 90) {
                clearInterval(interval);
            }
        }, 150);
        
        return interval;
    }
    
    // Set up page load detection
    function setupPageLoadDetection() {
        const hideLoader = () => {
            // Update to 100%
            if (percentageNumber) {
                percentageNumber.textContent = '100';
            }
            
            // Add slight delay for polish
            setTimeout(() => {
                hidePremiumLoader();
            }, 300);
        };
        
        // Hide when DOM is ready (faster UX)
        document.addEventListener('DOMContentLoaded', hideLoader);
        
        // Fallback: hide after max 4 seconds
        setTimeout(hideLoader, 1000);
    }
    
    // Hide loader with premium transition
    function hidePremiumLoader() {
        if (!loader) return;
        
        // Add loaded class for fade out
        loader.classList.add('loaded');
        
        // Remove active class from body
        body.classList.remove('premium-loader-active');
        
        // Clean up after transition
        setTimeout(() => {
            loader.style.display = 'none';
            
            // Dispatch event for other scripts
            window.dispatchEvent(new CustomEvent('premiumLoaderHidden'));
        }, 600); // Match CSS transition duration
    }
    
    // Prevent scrolling while loader is active
    function addScrollPrevention() {
        const preventScroll = (e) => {
            if (body.classList.contains('premium-loader-active')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        };
        
        // Add event listeners
        window.addEventListener('scroll', preventScroll, { passive: false });
        window.addEventListener('touchmove', preventScroll, { passive: false });
        window.addEventListener('wheel', preventScroll, { passive: false });
        
        // Clean up when loader is hidden
        window.addEventListener('premiumLoaderHidden', () => {
            window.removeEventListener('scroll', preventScroll);
            window.removeEventListener('touchmove', preventScroll);
            window.removeEventListener('wheel', preventScroll);
        });
    }
    
    // Manual control functions (optional)
    window.showPremiumLoader = () => {
        if (loader) {
            loader.style.display = 'flex';
            loader.classList.remove('loaded');
            body.classList.add('premium-loader-active');
        }
    };
    
    window.hidePremiumLoader = hidePremiumLoader;
    
    // Initialize on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPremiumLoader);
    } else {
        initPremiumLoader();
    }
})();
