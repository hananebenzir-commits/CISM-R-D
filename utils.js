/* =========================================
   UTILITY FUNCTIONS
   ========================================= */

'use strict';

/* ========================================
   FORM VALIDATION
   ======================================== */

class FormValidator {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (!this.form) return;
        
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        let isValid = true;
        const requiredFields = this.form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            this.submitForm();
        } else {
            this.focusFirstError();
        }
    }
    
    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        
        // Required validation
        if (field.hasAttribute('required') && !value) {
            this.showError(field, 'Ce champ est requis');
            return false;
        }
        
        // Email validation
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Email invalide');
                return false;
            }
        }
        
        // Phone validation
        if (type === 'tel' && value) {
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(value)) {
                this.showError(field, 'Numéro de téléphone invalide');
                return false;
            }
        }
        
        // Min length validation
        if (field.hasAttribute('minlength')) {
            const minLength = parseInt(field.getAttribute('minlength'));
            if (value.length < minLength) {
                this.showError(field, `Minimum ${minLength} caractères requis`);
                return false;
            }
        }
        
        this.clearError(field);
        return true;
    }
    
    showError(field, message) {
        const formGroup = field.closest('.form-group') || field.parentElement;
        formGroup.classList.add('error');
        
        let errorElement = formGroup.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        field.setAttribute('aria-invalid', 'true');
    }
    
    clearError(field) {
        const formGroup = field.closest('.form-group') || field.parentElement;
        formGroup.classList.remove('error');
        
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
        
        field.removeAttribute('aria-invalid');
    }
    
    focusFirstError() {
        const firstError = this.form.querySelector('.error input, .error textarea, .error select');
        if (firstError) {
            firstError.focus();
        }
    }
    
    submitForm() {
        const formData = new FormData(this.form);
        
        // Show loading state
        this.setLoadingState(true);
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            this.setLoadingState(false);
            this.showSuccess('Message envoyé avec succès !');
            this.form.reset();
        }, 1500);
        
        // Example API call:
        /*
        fetch('/api/contact', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            this.setLoadingState(false);
            this.showSuccess('Message envoyé avec succès !');
            this.form.reset();
        })
        .catch(error => {
            this.setLoadingState(false);
            this.showError(this.form, 'Une erreur est survenue. Veuillez réessayer.');
        });
        */
    }
    
    setLoadingState(isLoading) {
        const submitBtn = this.form.querySelector('[type="submit"]');
        
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            submitBtn.dataset.originalText = submitBtn.textContent;
            submitBtn.textContent = 'Envoi en cours...';
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitBtn.textContent = submitBtn.dataset.originalText || 'Envoyer';
        }
    }
    
    showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'alert alert-success';
        successDiv.textContent = message;
        
        this.form.insertBefore(successDiv, this.form.firstChild);
        
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
}

/* ========================================
   ACCORDION
   ======================================== */

class Accordion {
    constructor(selector) {
        this.items = document.querySelectorAll(selector);
        if (this.items.length === 0) return;
        
        this.init();
    }
    
    init() {
        this.items.forEach(item => {
            const trigger = item.querySelector('.accordion-trigger');
            const content = item.querySelector('.accordion-content');
            
            if (!trigger || !content) return;
            
            trigger.addEventListener('click', () => this.toggle(item));
        });
    }
    
    toggle(item) {
        const isActive = item.classList.contains('active');
        const content = item.querySelector('.accordion-content');
        
        // Close all other items (for exclusive accordion)
        this.items.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                const otherContent = otherItem.querySelector('.accordion-content');
                if (otherContent) {
                    otherContent.style.maxHeight = null;
                }
            }
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        } else {
            item.classList.remove('active');
            content.style.maxHeight = null;
        }
    }
}

/* ========================================
   MODAL
   ======================================== */

class Modal {
    constructor(selector) {
        this.modal = document.querySelector(selector);
        if (!this.modal) return;
        
        this.init();
    }
    
    init() {
        const closeBtn = this.modal.querySelector('.modal-close');
        const overlay = this.modal.querySelector('.modal-overlay');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => this.close());
        }
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        });
    }
    
    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ========================================
   TOAST NOTIFICATIONS
   ======================================== */

const Toast = {
    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // Add to container or create one
        let container = document.querySelector('.toast-container');
        
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        
        container.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove after duration
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },
    
    success(message, duration) {
        this.show(message, 'success', duration);
    },
    
    error(message, duration) {
        this.show(message, 'error', duration);
    },
    
    warning(message, duration) {
        this.show(message, 'warning', duration);
    },
    
    info(message, duration) {
        this.show(message, 'info', duration);
    }
};

/* ========================================
   LOCAL STORAGE HELPER
   ======================================== */

const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage set error:', e);
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage get error:', e);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage remove error:', e);
            return false;
        }
    },
    
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Storage clear error:', e);
            return false;
        }
    }
};

/* ========================================
   COPY TO CLIPBOARD
   ======================================== */

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text)
            .then(() => Toast.success('Copié dans le presse-papiers'))
            .catch(() => Toast.error('Erreur de copie'));
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        
        try {
            document.execCommand('copy');
            Toast.success('Copié dans le presse-papiers');
        } catch (e) {
            Toast.error('Erreur de copie');
        }
        
        document.body.removeChild(textarea);
    }
}

/* ========================================
   INITIALIZE ON DOM READY
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize accordions
    if (document.querySelector('.accordion-item')) {
        new Accordion('.accordion-item');
    }
    
    // Initialize forms
    if (document.querySelector('#contactForm')) {
        new FormValidator('#contactForm');
    }
    
    // Add toast styles
    addToastStyles();
});

/* ========================================
   ADD TOAST STYLES DYNAMICALLY
   ======================================== */

function addToastStyles() {
    if (document.querySelector('#toast-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
        .toast-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        .toast {
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-size: 14px;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            min-width: 250px;
            max-width: 400px;
        }
        
        .toast.show {
            opacity: 1;
            transform: translateX(0);
        }
        
        .toast-success {
            background-color: #4CAF50;
        }
        
        .toast-error {
            background-color: #F44336;
        }
        
        .toast-warning {
            background-color: #FF9800;
        }
        
        .toast-info {
            background-color: #2196F3;
        }
        
        .form-group.error input,
        .form-group.error textarea,
        .form-group.error select {
            border-color: #F44336;
        }
        
        .error-message {
            display: block;
            color: #F44336;
            font-size: 0.875rem;
            margin-top: 0.5rem;
        }
        
        .alert {
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
        }
        
        .alert-success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
    `;
    document.head.appendChild(style);
}

/* ========================================
   EXPORT (if using modules)
   ======================================== */
// export { FormValidator, Accordion, Modal, Toast, Storage, copyToClipboard };
