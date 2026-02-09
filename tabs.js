/* =========================================
   TABS SYSTEM JAVASCRIPT
   ========================================= */

'use strict';

document.addEventListener('DOMContentLoaded', function() {
    initTabs();
});

/* ========================================
   INITIALIZE TABS
   ======================================== */
function initTabs() {
    const tabContainers = document.querySelectorAll('[data-tabs]');
    
    tabContainers.forEach(container => {
        new TabSystem(container);
    });
    
    // Also initialize secteurs tabs specifically
    initSecteursTab();
}

/* ========================================
   TAB SYSTEM CLASS
   ======================================== */
class TabSystem {
    constructor(container) {
        this.container = container;
        this.tabs = container.querySelectorAll('[data-tab]');
        this.panels = [];
        
        this.init();
    }
    
    init() {
        // Find all panels for this tab system
        this.tabs.forEach(tab => {
            const targetId = tab.dataset.tab;
            const panel = document.getElementById(targetId);
            if (panel) {
                this.panels.push(panel);
            }
        });
        
        // Add click listeners
        this.tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => this.switchTab(index));
        });
        
        // Activate first tab by default
        if (this.tabs.length > 0) {
            this.switchTab(0);
        }
    }
    
    switchTab(index) {
        // Deactivate all tabs and panels
        this.tabs.forEach(tab => tab.classList.remove('active'));
        this.panels.forEach(panel => panel.classList.remove('active'));
        
        // Activate selected tab and panel
        this.tabs[index].classList.add('active');
        if (this.panels[index]) {
            this.panels[index].classList.add('active');
            
            // Trigger animation
            this.panels[index].style.animation = 'none';
            setTimeout(() => {
                this.panels[index].style.animation = '';
            }, 10);
        }
    }
}

/* ========================================
   SECTEURS TABS (Specific Implementation)
   ======================================== */
function initSecteursTab() {
    const tabs = document.querySelectorAll('.secteurs-tabs .tab');
    const panels = document.querySelectorAll('.secteur-panel');
    
    if (tabs.length === 0 || panels.length === 0) return;
    
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding panel
            const targetId = tab.dataset.tab;
            const targetPanel = document.getElementById(targetId);
            
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // Smooth scroll to content on mobile
                if (window.innerWidth < 768) {
                    targetPanel.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }
            }
        });
    });
    
    // Keyboard navigation
    tabs.forEach((tab, index) => {
        tab.addEventListener('keydown', (e) => {
            let newIndex = index;
            
            // Arrow right
            if (e.key === 'ArrowRight') {
                newIndex = (index + 1) % tabs.length;
            }
            // Arrow left
            else if (e.key === 'ArrowLeft') {
                newIndex = (index - 1 + tabs.length) % tabs.length;
            }
            // Home
            else if (e.key === 'Home') {
                newIndex = 0;
            }
            // End
            else if (e.key === 'End') {
                newIndex = tabs.length - 1;
            }
            else {
                return;
            }
            
            e.preventDefault();
            tabs[newIndex].click();
            tabs[newIndex].focus();
        });
    });
}

/* ========================================
   URL HASH SUPPORT
   ======================================== */
function initHashNavigation() {
    // Check if URL has a hash for a tab
    const hash = window.location.hash.substring(1);
    
    if (hash) {
        const tab = document.querySelector(`[data-tab="${hash}"]`);
        if (tab) {
            tab.click();
        }
    }
    
    // Update URL when tab is clicked
    const tabs = document.querySelectorAll('[data-tab]');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.dataset.tab;
            if (history.pushState) {
                history.pushState(null, null, `#${tabId}`);
            }
        });
    });
}

// Initialize hash navigation
document.addEventListener('DOMContentLoaded', initHashNavigation);
