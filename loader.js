
// Preloader functionality
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    const body = document.body;
    
    // Add preloader-active class to body
    body.classList.add('preloader-active');
    
    // Simulate progress percentage (optional, remove if you want natural load)
    let progress = 0;
    const progressPercentage = document.querySelector('.progress-percentage');
    const progressFill = document.querySelector('.progress-fill');
    
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        if (progressPercentage) {
            progressPercentage.textContent = Math.floor(progress) + '%';
        }
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
        
        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, 200);
    
    // Function to hide preloader
    function hidePreloader() {
        // Add loaded class to trigger fade out
        preloader.classList.add('loaded');
        
        // Remove preloader-active class from body
        body.classList.remove('preloader-active');
        
        // Remove preloader from DOM after animation completes
        setTimeout(() => {
            preloader.style.display = 'none';
            
            // Dispatch custom event for any other scripts that might need to know
            window.dispatchEvent(new Event('preloaderHidden'));
        }, 600); // Match this with CSS transition duration
    }
    
    // Hide preloader when page is fully loaded
    window.addEventListener('load', function() {
        // Set progress to 100%
        if (progressPercentage) progressPercentage.textContent = '100%';
        if (progressFill) progressFill.style.width = '100%';
        
        // Hide preloader after a minimum time for better UX
        setTimeout(hidePreloader, 9000);
    });
    
    // Fallback: hide preloader after maximum wait time (5 seconds)
    setTimeout(hidePreloader, 800);
    
    // Prevent scrolling while preloader is active
    function preventScroll(e) {
        if (body.classList.contains('preloader-active')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }
    
    // Add scroll prevention
    window.addEventListener('scroll', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('wheel', preventScroll, { passive: false });
    
    // Clean up event listeners after preloader is hidden
    window.addEventListener('preloaderHidden', function() {
        window.removeEventListener('scroll', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
        window.removeEventListener('wheel', preventScroll);
    });
});

