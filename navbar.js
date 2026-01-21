// Simple Mobile Navigation Controller
document.addEventListener('DOMContentLoaded', function() {
    console.log('Future Asset Navigation - Loading...');
    
    // DOM Elements
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileClose = document.getElementById('mobileClose');
    const mobileNav = document.getElementById('mobileNav');
    const mobileDropdownToggle = document.getElementById('mobileDropdownToggle');
    const mobileDropdownMenu = document.getElementById('mobileDropdownMenu');
    const desktopDropdown = document.querySelector('.dropdown');
    const siteHeader = document.querySelector('.site-header');
    
    // State variables
    let isMobileMenuOpen = false;
    let isMobileDropdownOpen = false;
    let lastScrollY = 0;
    
    // Initialize
    initNavigation();
    
    function initNavigation() {
        console.log('Initializing navigation...');
        
        // Mobile Menu Toggle
        if (mobileToggle) {
            mobileToggle.addEventListener('click', toggleMobileMenu);
            console.log('Mobile toggle button found');
        } else {
            console.error('Mobile toggle button not found!');
        }
        
        // Mobile Menu Close
        if (mobileClose) {
            mobileClose.addEventListener('click', closeMobileMenu);
        }
        
        // Mobile Dropdown Toggle
        if (mobileDropdownToggle) {
            mobileDropdownToggle.addEventListener('click', toggleMobileDropdown);
        }
        
        // Desktop Dropdown Hover
        if (desktopDropdown) {
            desktopDropdown.addEventListener('mouseenter', openDesktopDropdown);
            desktopDropdown.addEventListener('mouseleave', closeDesktopDropdown);
        }
        
        // Scroll Effect
        window.addEventListener('scroll', handleScroll);
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (isMobileMenuOpen && 
                !mobileNav.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close mobile menu when clicking links
        const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-dropdown-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Handle window resize
        window.addEventListener('resize', handleResize);
        
        console.log('Navigation initialized successfully');
    }
    
    function toggleMobileMenu() {
        console.log('Toggle mobile menu clicked');
        if (isMobileMenuOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }
    
    function openMobileMenu() {
        console.log('Opening mobile menu');
        isMobileMenuOpen = true;
        mobileNav.classList.add('active');
        mobileToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Close dropdown if open
        if (isMobileDropdownOpen) {
            closeMobileDropdown();
        }
    }
    
    function closeMobileMenu() {
        console.log('Closing mobile menu');
        isMobileMenuOpen = false;
        mobileNav.classList.remove('active');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function toggleMobileDropdown(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (isMobileDropdownOpen) {
            closeMobileDropdown();
        } else {
            openMobileDropdown();
        }
    }
    
    function openMobileDropdown() {
        isMobileDropdownOpen = true;
        mobileDropdownMenu.classList.add('active');
        mobileDropdownToggle.classList.add('active');
    }
    
    function closeMobileDropdown() {
        isMobileDropdownOpen = false;
        mobileDropdownMenu.classList.remove('active');
        mobileDropdownToggle.classList.remove('active');
    }
    
    function openDesktopDropdown() {
        if (window.innerWidth >= 1025) {
            desktopDropdown.classList.add('hover');
        }
    }
    
    function closeDesktopDropdown() {
        desktopDropdown.classList.remove('hover');
    }
    
    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        // Add/remove shadow on scroll
        if (currentScrollY > 10) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
        
        // Close mobile menu on scroll down
        if (isMobileMenuOpen && currentScrollY > lastScrollY) {
            closeMobileMenu();
        }
        
        lastScrollY = currentScrollY;
    }
    
    function handleResize() {
        const isDesktop = window.innerWidth >= 1025;
        
        // Reset mobile menu if resizing to desktop
        if (isDesktop && isMobileMenuOpen) {
            closeMobileMenu();
        }
        
        // Reset mobile dropdown if resizing
        if (isDesktop && isMobileDropdownOpen) {
            closeMobileDropdown();
        }
    }
    
    // Make functions available globally for debugging
    window.debugNav = {
        openMobileMenu,
        closeMobileMenu,
        toggleMobileMenu,
        isMobileMenuOpen: () => isMobileMenuOpen
    };
    
    console.log('Navigation ready. Mobile menu should work now.');
});