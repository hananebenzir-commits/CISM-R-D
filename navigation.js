/* =========================================
   NAVIGATION JAVASCRIPT
   ========================================= */

'use strict';

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== STICKY HEADER ========== 
    initStickyHeader();
    
    // ========== MOBILE MENU ========== 
    initMobileMenu();
    
    // ========== SUBMENU (Mobile) ========== 
    initMobileSubmenus();
    
    // ========== ACTIVE NAV LINK ========== 
    initActiveNavLink();
});

/* ========================================
   STICKY HEADER ON SCROLL
   ======================================== */
function initStickyHeader() {
    const header = document.querySelector('.header');
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class for styling
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/* ========================================
   MOBILE MENU TOGGLE
   ======================================== */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!menuToggle || !navMenu) return;
    
    // Toggle menu on click
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Don't close if it's a submenu parent
            if (link.parentElement.classList.contains('has-submenu') && 
                window.innerWidth < 992) {
                return;
            }
            
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && 
            !menuToggle.contains(e.target) && 
            navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });
}

/* ========================================
   MOBILE SUBMENUS
   ======================================== */
function initMobileSubmenus() {
    const hasSubmenu = document.querySelectorAll('.has-submenu');
    
    if (window.innerWidth >= 992) return;
    
    hasSubmenu.forEach(item => {
        const link = item.querySelector('a');
        
        link.addEventListener('click', (e) => {
            if (window.innerWidth < 992) {
                e.preventDefault();
                item.classList.toggle('active');
            }
        });
    });
    
    // Recalculate on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth >= 992) {
                hasSubmenu.forEach(item => {
                    item.classList.remove('active');
                });
            }
        }, 250);
    });
}

/* ========================================
   ACTIVE NAV LINK HIGHLIGHTING
   ======================================== */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-menu > li > a');
    const currentPath = window.location.pathname;
    
    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        
        // Check if current page matches link
        if (currentPath === linkPath || 
            (linkPath !== '/' && currentPath.startsWith(linkPath))) {
            link.classList.add('active');
        }
        
        // Also highlight on scroll to sections
        if (link.getAttribute('href').startsWith('#')) {
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.addEventListener('scroll', () => {
                    const scrollPosition = window.pageYOffset + 100;
                    const sectionTop = targetSection.offsetTop;
                    const sectionBottom = sectionTop + targetSection.offsetHeight;
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                        navLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                });
            }
        }
    });
}

/* ========================================
   PREVENT BODY SCROLL WHEN MENU IS OPEN
   ======================================== */
const style = document.createElement('style');
style.textContent = `
    body.menu-open {
        overflow: hidden;
    }
    
    @media (max-width: 991px) {
        body.menu-open {
            position: fixed;
            width: 100%;
        }
    }
`;
document.head.appendChild(style);
