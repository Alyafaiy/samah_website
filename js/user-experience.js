// User Experience Enhancements for Samah Platform
// تحسينات تجربة المستخدم لمنصة سمح

class SamahUserExperience {
    constructor() {
        this.scrollPosition = 0;
        this.isScrolling = false;
        this.touchStartY = 0;
        this.touchEndY = 0;
        this.notifications = [];
        this.tooltips = new Map();
        
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupScrollToTop();
        this.setupLazyAnimations();
        this.setupTooltips();
        this.setupNotificationSystem();
        this.setupAccessibilityFeatures();
        this.setupTouchGestures();
        this.setupKeyboardNavigation();
        this.setupLoadingStates();
        this.setupErrorHandling();
        this.setupProgressIndicators();
    }

    setupSmoothScrolling() {
        // Enhanced smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                
                if (target) {
                    const headerHeight = document.querySelector('.main-header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    this.smoothScrollTo(targetPosition, 800);
                }
            });
        });
    }

    smoothScrollTo(targetPosition, duration = 800) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = this.easeInOutQuad(timeElapsed, startPosition, distance, duration);
            
            window.scrollTo(0, run);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    }

    easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    setupScrollToTop() {
        // Create scroll to top button
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.className = 'scroll-to-top';
        scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollToTopBtn.title = 'العودة إلى الأعلى';
        scrollToTopBtn.setAttribute('aria-label', 'العودة إلى أعلى الصفحة');
        
        document.body.appendChild(scrollToTopBtn);

        // Show/hide button based on scroll position
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
            
            // Hide button while scrolling
            scrollToTopBtn.classList.add('scrolling');
            scrollTimeout = setTimeout(() => {
                scrollToTopBtn.classList.remove('scrolling');
            }, 150);
        }, { passive: true });

        // Scroll to top on click
        scrollToTopBtn.addEventListener('click', () => {
            this.smoothScrollTo(0, 600);
        });
    }

    setupLazyAnimations() {
        // Intersection Observer for animations
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animationType = element.dataset.animation || 'fadeInUp';
                    const delay = element.dataset.animationDelay || 0;
                    
                    setTimeout(() => {
                        element.classList.add('animate', animationType);
                    }, delay);
                    
                    animationObserver.unobserve(element);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements with animation data attributes
        document.querySelectorAll('[data-animation]').forEach(el => {
            animationObserver.observe(el);
        });
    }

    setupTooltips() {
        // Create tooltip container
        const tooltipContainer = document.createElement('div');
        tooltipContainer.className = 'tooltip-container';
        document.body.appendChild(tooltipContainer);

        // Setup tooltips for elements with title or data-tooltip
        document.querySelectorAll('[title], [data-tooltip]').forEach(element => {
            const tooltipText = element.dataset.tooltip || element.title;
            if (!tooltipText) return;

            // Remove default title to prevent browser tooltip
            if (element.title) {
                element.dataset.tooltip = element.title;
                element.removeAttribute('title');
            }

            this.createTooltip(element, tooltipText);
        });
    }

    createTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = text;
        tooltip.setAttribute('role', 'tooltip');
        
        let showTimeout, hideTimeout;

        const showTooltip = (e) => {
            clearTimeout(hideTimeout);
            showTimeout = setTimeout(() => {
                document.querySelector('.tooltip-container').appendChild(tooltip);
                this.positionTooltip(tooltip, element, e);
                tooltip.classList.add('visible');
            }, 500);
        };

        const hideTooltip = () => {
            clearTimeout(showTimeout);
            hideTimeout = setTimeout(() => {
                tooltip.classList.remove('visible');
                setTimeout(() => {
                    if (tooltip.parentNode) {
                        tooltip.parentNode.removeChild(tooltip);
                    }
                }, 200);
            }, 100);
        };

        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
        element.addEventListener('focus', showTooltip);
        element.addEventListener('blur', hideTooltip);

        this.tooltips.set(element, tooltip);
    }

    positionTooltip(tooltip, element, event) {
        const rect = element.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        let top = rect.top - tooltipRect.height - 10;

        // Adjust if tooltip goes outside viewport
        if (left < 10) left = 10;
        if (left + tooltipRect.width > viewportWidth - 10) {
            left = viewportWidth - tooltipRect.width - 10;
        }
        if (top < 10) {
            top = rect.bottom + 10;
            tooltip.classList.add('bottom');
        } else {
            tooltip.classList.remove('bottom');
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }

    setupNotificationSystem() {
        // Create notification container
        const notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        notificationContainer.setAttribute('aria-live', 'polite');
        document.body.appendChild(notificationContainer);
    }

    showNotification(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = this.getNotificationIcon(type);
        notification.innerHTML = `
            <div class="notification-content">
                <i class="${icon}"></i>
                <span class="notification-message">${message}</span>
                <button class="notification-close" aria-label="إغلاق الإشعار">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        const container = document.querySelector('.notification-container');
        container.appendChild(notification);

        // Add to notifications array
        this.notifications.push(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('visible');
        }, 100);

        // Setup close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.hideNotification(notification);
        });

        // Auto hide after duration
        if (duration > 0) {
            setTimeout(() => {
                this.hideNotification(notification);
            }, duration);
        }

        return notification;
    }

    hideNotification(notification) {
        notification.classList.remove('visible');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            const index = this.notifications.indexOf(notification);
            if (index > -1) {
                this.notifications.splice(index, 1);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        return icons[type] || icons.info;
    }

    setupAccessibilityFeatures() {
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'تخطي إلى المحتوى الرئيسي';
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Focus management
        this.setupFocusManagement();
        
        // ARIA live regions
        this.setupAriaLiveRegions();
        
        // High contrast mode detection
        this.setupHighContrastMode();
    }

    setupFocusManagement() {
        // Focus trap for modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                const modal = document.querySelector('.modal.active');
                if (modal) {
                    this.trapFocus(e, modal);
                }
            }
        });

        // Focus visible indicator
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }

    trapFocus(e, container) {
        const focusableElements = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }

    setupAriaLiveRegions() {
        // Create live region for dynamic content updates
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);
    }

    announceToScreenReader(message) {
        const liveRegion = document.getElementById('live-region');
        if (liveRegion) {
            liveRegion.textContent = message;
            setTimeout(() => {
                liveRegion.textContent = '';
            }, 1000);
        }
    }

    setupHighContrastMode() {
        // Detect high contrast mode
        const highContrastMediaQuery = window.matchMedia('(prefers-contrast: high)');
        
        const handleHighContrast = (e) => {
            if (e.matches) {
                document.body.classList.add('high-contrast');
            } else {
                document.body.classList.remove('high-contrast');
            }
        };

        highContrastMediaQuery.addEventListener('change', handleHighContrast);
        handleHighContrast(highContrastMediaQuery);
    }

    setupTouchGestures() {
        // Swipe gestures for mobile
        document.addEventListener('touchstart', (e) => {
            this.touchStartY = e.touches[0].clientY;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            this.touchEndY = e.changedTouches[0].clientY;
            this.handleSwipe();
        }, { passive: true });
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = this.touchStartY - this.touchEndY;

        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                // Swipe up
                this.handleSwipeUp();
            } else {
                // Swipe down
                this.handleSwipeDown();
            }
        }
    }

    handleSwipeUp() {
        // Hide mobile menu if open
        const mobileMenu = document.querySelector('.main-nav.mobile-open');
        if (mobileMenu) {
            mobileMenu.classList.remove('mobile-open');
        }
    }

    handleSwipeDown() {
        // Show scroll to top button
        const scrollToTopBtn = document.querySelector('.scroll-to-top');
        if (scrollToTopBtn && window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('pulse');
            setTimeout(() => {
                scrollToTopBtn.classList.remove('pulse');
            }, 1000);
        }
    }

    setupKeyboardNavigation() {
        // Enhanced keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'Escape':
                    this.handleEscapeKey();
                    break;
                case 'Enter':
                case ' ':
                    this.handleActivationKey(e);
                    break;
                case 'ArrowUp':
                case 'ArrowDown':
                    this.handleArrowKeys(e);
                    break;
            }
        });
    }

    handleEscapeKey() {
        // Close modals, dropdowns, etc.
        const openDropdowns = document.querySelectorAll('.dropdown.open');
        openDropdowns.forEach(dropdown => {
            dropdown.classList.remove('open');
        });

        const openModals = document.querySelectorAll('.modal.active');
        openModals.forEach(modal => {
            modal.classList.remove('active');
        });

        const mobileMenu = document.querySelector('.main-nav.mobile-open');
        if (mobileMenu) {
            mobileMenu.classList.remove('mobile-open');
        }
    }

    handleActivationKey(e) {
        const target = e.target;
        
        // Handle custom interactive elements
        if (target.classList.contains('card-clickable') || 
            target.classList.contains('custom-button')) {
            e.preventDefault();
            target.click();
        }
    }

    handleArrowKeys(e) {
        const target = e.target;
        
        // Handle dropdown navigation
        if (target.closest('.dropdown-menu')) {
            e.preventDefault();
            const items = target.closest('.dropdown-menu').querySelectorAll('a');
            const currentIndex = Array.from(items).indexOf(target);
            
            if (e.key === 'ArrowDown' && currentIndex < items.length - 1) {
                items[currentIndex + 1].focus();
            } else if (e.key === 'ArrowUp' && currentIndex > 0) {
                items[currentIndex - 1].focus();
            }
        }
    }

    setupLoadingStates() {
        // Global loading indicator
        const loadingIndicator = document.createElement('div');
        loadingIndicator.className = 'loading-indicator';
        loadingIndicator.innerHTML = `
            <div class="loading-spinner"></div>
            <span class="loading-text">جاري التحميل...</span>
        `;
        document.body.appendChild(loadingIndicator);
    }

    showLoading(message = 'جاري التحميل...') {
        const indicator = document.querySelector('.loading-indicator');
        const text = indicator.querySelector('.loading-text');
        text.textContent = message;
        indicator.classList.add('visible');
        
        // Announce to screen readers
        this.announceToScreenReader(message);
    }

    hideLoading() {
        const indicator = document.querySelector('.loading-indicator');
        indicator.classList.remove('visible');
    }

    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            this.showNotification('حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.', 'error');
        });

        // Unhandled promise rejection handler
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
            this.showNotification('حدث خطأ في التحميل. يرجى التحقق من اتصال الإنترنت.', 'error');
        });
    }

    setupProgressIndicators() {
        // Reading progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            progressBar.style.width = Math.min(scrollPercent, 100) + '%';
        }, { passive: true });
    }

    // Public API methods
    showSuccessMessage(message) {
        return this.showNotification(message, 'success');
    }

    showErrorMessage(message) {
        return this.showNotification(message, 'error');
    }

    showWarningMessage(message) {
        return this.showNotification(message, 'warning');
    }

    showInfoMessage(message) {
        return this.showNotification(message, 'info');
    }

    scrollToElement(selector, offset = 0) {
        const element = document.querySelector(selector);
        if (element) {
            const targetPosition = element.offsetTop - offset;
            this.smoothScrollTo(targetPosition);
        }
    }

    addTooltip(element, text) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        if (element) {
            this.createTooltip(element, text);
        }
    }

    removeTooltip(element) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        if (element && this.tooltips.has(element)) {
            const tooltip = this.tooltips.get(element);
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
            this.tooltips.delete(element);
        }
    }

    getAccessibilityReport() {
        return {
            tooltipsCount: this.tooltips.size,
            notificationsCount: this.notifications.length,
            hasSkipLink: !!document.querySelector('.skip-link'),
            hasLiveRegion: !!document.getElementById('live-region'),
            keyboardNavigationEnabled: document.body.classList.contains('keyboard-navigation'),
            highContrastMode: document.body.classList.contains('high-contrast')
        };
    }
}

// Initialize user experience enhancements
document.addEventListener('DOMContentLoaded', () => {
    window.samahUserExperience = new SamahUserExperience();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahUserExperience;
}
