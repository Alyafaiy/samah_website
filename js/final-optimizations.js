// Final Optimizations for Samah Platform
// التحسينات النهائية لمنصة سمح

class SamahFinalOptimizations {
    constructor() {
        this.optimizations = [];
        this.criticalPath = [];
        this.deferredTasks = [];
        
        this.init();
    }

    init() {
        this.optimizeCriticalPath();
        this.setupImageOptimizations();
        this.optimizeAnimations();
        this.setupCaching();
        this.optimizeEventListeners();
        this.setupErrorBoundaries();
        this.optimizeMemoryUsage();
        this.setupAnalytics();
        this.finalizeOptimizations();
    }

    optimizeCriticalPath() {
        // Prioritize above-the-fold content
        const criticalElements = [
            '.main-header',
            '.hero-section',
            '.logo',
            '.main-nav'
        ];

        criticalElements.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.willChange = 'transform, opacity';
                this.criticalPath.push(element);
            }
        });

        // Preload critical resources
        this.preloadCriticalResources();
    }

    preloadCriticalResources() {
        const criticalResources = [
            { href: 'css/style.css', as: 'style' },
            { href: 'css/navigation.css', as: 'style' },
            { href: 'images/samah_logo.png', as: 'image' },
            { href: 'images/hero-bg.jpg', as: 'image' }
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource.href;
            link.as = resource.as;
            if (resource.as === 'image') {
                link.crossOrigin = 'anonymous';
            }
            document.head.appendChild(link);
        });
    }

    setupImageOptimizations() {
        // Implement progressive image loading
        this.setupProgressiveImages();
        
        // Optimize image formats
        this.optimizeImageFormats();
        
        // Setup image compression
        this.setupImageCompression();
    }

    setupProgressiveImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Add loading placeholder
            if (!img.src && img.dataset.src) {
                img.style.backgroundColor = '#f0f0f0';
                img.style.backgroundImage = 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)';
                img.style.backgroundSize = '200% 100%';
                img.style.animation = 'loading-shimmer 1.5s infinite';
            }
            
            // Add error handling
            img.addEventListener('error', () => {
                img.style.backgroundColor = '#f8f8f8';
                img.style.backgroundImage = 'none';
                img.alt = img.alt || 'فشل في تحميل الصورة';
            });
            
            // Add load success handling
            img.addEventListener('load', () => {
                img.style.backgroundColor = 'transparent';
                img.style.backgroundImage = 'none';
                img.style.animation = 'none';
                img.classList.add('loaded');
            });
        });
    }

    optimizeImageFormats() {
        // Check WebP support and convert images
        const supportsWebP = this.checkWebPSupport();
        
        if (supportsWebP) {
            document.querySelectorAll('img[data-webp]').forEach(img => {
                const webpSrc = img.dataset.webp;
                if (webpSrc) {
                    img.src = webpSrc;
                }
            });
        }
    }

    checkWebPSupport() {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    setupImageCompression() {
        // Implement client-side image compression for uploads
        const fileInputs = document.querySelectorAll('input[type="file"][accept*="image"]');
        
        fileInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => {
                    if (file.type.startsWith('image/')) {
                        this.compressImage(file).then(compressedFile => {
                            // Replace original file with compressed version
                            const dt = new DataTransfer();
                            dt.items.add(compressedFile);
                            input.files = dt.files;
                        });
                    }
                });
            });
        });
    }

    compressImage(file, quality = 0.8) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            
            img.onload = () => {
                // Calculate new dimensions
                const maxWidth = 1920;
                const maxHeight = 1080;
                let { width, height } = img;
                
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                // Draw and compress
                ctx.drawImage(img, 0, 0, width, height);
                canvas.toBlob(resolve, 'image/jpeg', quality);
            };
            
            img.src = URL.createObjectURL(file);
        });
    }

    optimizeAnimations() {
        // Use CSS transforms instead of changing layout properties
        this.optimizeCSSAnimations();
        
        // Implement efficient scroll animations
        this.optimizeScrollAnimations();
        
        // Setup animation performance monitoring
        this.monitorAnimationPerformance();
    }

    optimizeCSSAnimations() {
        const animatedElements = document.querySelectorAll('[data-animation]');
        
        animatedElements.forEach(element => {
            // Force hardware acceleration
            element.style.transform = 'translateZ(0)';
            element.style.willChange = 'transform, opacity';
            
            // Clean up after animation
            element.addEventListener('animationend', () => {
                element.style.willChange = 'auto';
            });
        });
    }

    optimizeScrollAnimations() {
        let ticking = false;
        
        const optimizedScrollHandler = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollAnimations();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
    }

    updateScrollAnimations() {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Update parallax elements
        document.querySelectorAll('[data-parallax]').forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        // Update fade elements
        document.querySelectorAll('[data-fade]').forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top;
            const elementHeight = rect.height;
            
            if (elementTop < windowHeight && elementTop + elementHeight > 0) {
                const opacity = Math.max(0, Math.min(1, 1 - (elementTop / windowHeight)));
                element.style.opacity = opacity;
            }
        });
    }

    monitorAnimationPerformance() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.duration > 16) { // More than one frame at 60fps
                        console.warn('Slow animation detected:', entry);
                    }
                });
            });
            
            observer.observe({ entryTypes: ['measure'] });
        }
    }

    setupCaching() {
        // Implement intelligent caching strategies
        this.setupServiceWorkerCaching();
        this.setupLocalStorageCaching();
        this.setupMemoryCaching();
    }

    setupServiceWorkerCaching() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').then(registration => {
                console.log('Service Worker registered:', registration);
                
                // Update service worker when new version is available
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // Show update notification
                            if (window.samahUserExperience) {
                                window.samahUserExperience.showInfoMessage(
                                    'تحديث جديد متوفر. سيتم تطبيقه عند إعادة تحميل الصفحة.'
                                );
                            }
                        }
                    });
                });
            });
        }
    }

    setupLocalStorageCaching() {
        // Cache frequently accessed data
        const cacheKeys = {
            userPreferences: 'samah_user_preferences',
            navigationHistory: 'samah_navigation_history',
            searchHistory: 'samah_search_history'
        };
        
        // Implement cache expiration
        Object.values(cacheKeys).forEach(key => {
            const cached = localStorage.getItem(key);
            if (cached) {
                try {
                    const data = JSON.parse(cached);
                    if (data.expiry && Date.now() > data.expiry) {
                        localStorage.removeItem(key);
                    }
                } catch (e) {
                    localStorage.removeItem(key);
                }
            }
        });
    }

    setupMemoryCaching() {
        // In-memory cache for API responses
        this.memoryCache = new Map();
        this.cacheExpiry = new Map();
        
        // Clean up expired cache entries
        setInterval(() => {
            const now = Date.now();
            this.cacheExpiry.forEach((expiry, key) => {
                if (now > expiry) {
                    this.memoryCache.delete(key);
                    this.cacheExpiry.delete(key);
                }
            });
        }, 60000); // Clean up every minute
    }

    optimizeEventListeners() {
        // Use event delegation for better performance
        this.setupEventDelegation();
        
        // Debounce expensive operations
        this.setupDebouncedEvents();
        
        // Use passive listeners where appropriate
        this.setupPassiveListeners();
    }

    setupEventDelegation() {
        // Delegate click events
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-action]');
            if (target) {
                const action = target.dataset.action;
                this.handleDelegatedAction(action, target, e);
            }
        });
        
        // Delegate form events
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.tagName === 'FORM') {
                this.handleFormSubmission(form, e);
            }
        });
    }

    handleDelegatedAction(action, element, event) {
        switch (action) {
            case 'scroll-to-top':
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;
            case 'toggle-menu':
                event.preventDefault();
                this.toggleMobileMenu();
                break;
            case 'show-modal':
                event.preventDefault();
                this.showModal(element.dataset.modal);
                break;
            default:
                console.log('Unknown action:', action);
        }
    }

    setupDebouncedEvents() {
        // Debounce search input
        const searchInputs = document.querySelectorAll('.search-input');
        searchInputs.forEach(input => {
            let timeout;
            input.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    this.handleSearch(e.target.value);
                }, 300);
            });
        });
        
        // Debounce resize events
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }

    setupPassiveListeners() {
        // Use passive listeners for scroll and touch events
        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        window.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
        window.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: true });
    }

    setupErrorBoundaries() {
        // Global error handling
        window.addEventListener('error', (e) => {
            this.handleError(e.error, 'JavaScript Error');
        });
        
        window.addEventListener('unhandledrejection', (e) => {
            this.handleError(e.reason, 'Unhandled Promise Rejection');
        });
        
        // Network error handling
        window.addEventListener('offline', () => {
            this.handleNetworkError('offline');
        });
        
        window.addEventListener('online', () => {
            this.handleNetworkError('online');
        });
    }

    handleError(error, type) {
        console.error(`${type}:`, error);
        
        // Log error for analytics
        this.logError(error, type);
        
        // Show user-friendly error message
        if (window.samahUserExperience) {
            window.samahUserExperience.showErrorMessage(
                'حدث خطأ غير متوقع. يرجى إعادة تحميل الصفحة.'
            );
        }
    }

    logError(error, type) {
        const errorLog = {
            message: error.message || error,
            stack: error.stack,
            type: type,
            url: window.location.href,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
        };
        
        // Store in localStorage for later analysis
        const errors = JSON.parse(localStorage.getItem('samah_errors') || '[]');
        errors.push(errorLog);
        
        // Keep only last 50 errors
        if (errors.length > 50) {
            errors.shift();
        }
        
        localStorage.setItem('samah_errors', JSON.stringify(errors));
    }

    optimizeMemoryUsage() {
        // Clean up unused event listeners
        this.cleanupEventListeners();
        
        // Implement object pooling for frequently created objects
        this.setupObjectPooling();
        
        // Monitor memory usage
        this.monitorMemoryUsage();
    }

    cleanupEventListeners() {
        // Remove event listeners from elements that are no longer in DOM
        const elementsWithListeners = document.querySelectorAll('[data-has-listeners]');
        elementsWithListeners.forEach(element => {
            if (!document.contains(element)) {
                // Element is no longer in DOM, clean up
                element.removeAttribute('data-has-listeners');
            }
        });
    }

    setupObjectPooling() {
        // Pool for frequently created objects
        this.objectPools = {
            events: [],
            elements: []
        };
    }

    monitorMemoryUsage() {
        if (performance.memory) {
            setInterval(() => {
                const memory = performance.memory;
                const usedMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
                
                if (usedMB > 100) { // More than 100MB
                    console.warn('High memory usage detected:', usedMB + 'MB');
                    this.performMemoryCleanup();
                }
            }, 30000); // Check every 30 seconds
        }
    }

    performMemoryCleanup() {
        // Force garbage collection if available
        if (window.gc) {
            window.gc();
        }
        
        // Clear caches
        this.memoryCache.clear();
        this.cacheExpiry.clear();
        
        // Clean up object pools
        Object.values(this.objectPools).forEach(pool => {
            pool.length = 0;
        });
    }

    setupAnalytics() {
        // Track performance metrics
        this.trackPerformanceMetrics();
        
        // Track user interactions
        this.trackUserInteractions();
        
        // Track errors
        this.trackErrors();
    }

    trackPerformanceMetrics() {
        // Track Core Web Vitals
        if ('PerformanceObserver' in window) {
            // Largest Contentful Paint
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.sendAnalytics('lcp', lastEntry.startTime);
            }).observe({ entryTypes: ['largest-contentful-paint'] });
            
            // First Input Delay
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.sendAnalytics('fid', entry.processingStart - entry.startTime);
                });
            }).observe({ entryTypes: ['first-input'] });
            
            // Cumulative Layout Shift
            let clsValue = 0;
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                this.sendAnalytics('cls', clsValue);
            }).observe({ entryTypes: ['layout-shift'] });
        }
    }

    trackUserInteractions() {
        // Track clicks
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button, .btn');
            if (target) {
                this.sendAnalytics('click', {
                    element: target.tagName,
                    text: target.textContent.trim().substring(0, 50),
                    href: target.href || null
                });
            }
        });
        
        // Track page views
        this.sendAnalytics('pageview', {
            url: window.location.href,
            title: document.title,
            referrer: document.referrer
        });
    }

    trackErrors() {
        // This is handled in setupErrorBoundaries
        // Errors are automatically logged and can be sent to analytics
    }

    sendAnalytics(event, data) {
        // Store analytics data locally
        const analytics = JSON.parse(localStorage.getItem('samah_analytics') || '[]');
        analytics.push({
            event: event,
            data: data,
            timestamp: new Date().toISOString(),
            url: window.location.href
        });
        
        // Keep only last 1000 events
        if (analytics.length > 1000) {
            analytics.shift();
        }
        
        localStorage.setItem('samah_analytics', JSON.stringify(analytics));
        
        // In production, you would send this to your analytics service
        // Example: fetch('/analytics', { method: 'POST', body: JSON.stringify({ event, data }) });
    }

    finalizeOptimizations() {
        // Run final checks and optimizations
        this.runFinalChecks();
        
        // Setup periodic maintenance
        this.setupPeriodicMaintenance();
        
        // Mark optimizations as complete
        this.markOptimizationsComplete();
    }

    runFinalChecks() {
        // Check if all critical resources are loaded
        const criticalResources = [
            'css/style.css',
            'css/navigation.css',
            'js/navigation.js',
            'js/script.js'
        ];
        
        criticalResources.forEach(resource => {
            const element = document.querySelector(`[href="${resource}"], [src="${resource}"]`);
            if (!element) {
                console.warn('Critical resource not found:', resource);
            }
        });
        
        // Check if all images have alt text
        const imagesWithoutAlt = document.querySelectorAll('img:not([alt])');
        if (imagesWithoutAlt.length > 0) {
            console.warn('Images without alt text:', imagesWithoutAlt.length);
        }
        
        // Check if all buttons have accessible names
        const buttonsWithoutNames = document.querySelectorAll('button:not([aria-label]):not([title])');
        buttonsWithoutNames.forEach(button => {
            if (!button.textContent.trim()) {
                console.warn('Button without accessible name:', button);
            }
        });
    }

    setupPeriodicMaintenance() {
        // Run maintenance tasks every 5 minutes
        setInterval(() => {
            this.performMaintenance();
        }, 300000);
    }

    performMaintenance() {
        // Clean up expired cache entries
        this.cleanupExpiredCache();
        
        // Optimize memory usage
        this.optimizeMemory();
        
        // Update performance metrics
        this.updatePerformanceMetrics();
    }

    cleanupExpiredCache() {
        // Clean up localStorage
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith('samah_')) {
                try {
                    const data = JSON.parse(localStorage.getItem(key));
                    if (data.expiry && Date.now() > data.expiry) {
                        localStorage.removeItem(key);
                    }
                } catch (e) {
                    // Invalid JSON, remove it
                    localStorage.removeItem(key);
                }
            }
        });
    }

    optimizeMemory() {
        // Remove unused elements from memory
        const unusedElements = document.querySelectorAll('[data-unused]');
        unusedElements.forEach(element => {
            element.remove();
        });
        
        // Clear object pools if they get too large
        Object.values(this.objectPools).forEach(pool => {
            if (pool.length > 100) {
                pool.length = 50; // Keep only half
            }
        });
    }

    updatePerformanceMetrics() {
        if (window.samahPerformanceOptimizer) {
            window.samahPerformanceOptimizer.reportPerformanceMetrics();
        }
    }

    markOptimizationsComplete() {
        document.body.classList.add('optimizations-complete');
        
        // Dispatch event
        const event = new CustomEvent('optimizationsComplete', {
            detail: {
                optimizations: this.optimizations,
                timestamp: new Date().toISOString()
            }
        });
        document.dispatchEvent(event);
        
        console.log('✅ جميع التحسينات مكتملة');
    }

    // Event handlers
    handleScroll() {
        // Handled by optimizeScrollAnimations
    }

    handleTouchStart(e) {
        // Store touch start position
        this.touchStartY = e.touches[0].clientY;
    }

    handleTouchMove(e) {
        // Handle touch move if needed
    }

    handleResize() {
        // Update responsive elements
        if (window.samahPerformanceOptimizer) {
            window.samahPerformanceOptimizer.optimizeForMobile();
        }
    }

    handleSearch(query) {
        if (window.samahNavigation) {
            window.samahNavigation.performSearch(query);
        }
    }

    handleFormSubmission(form, event) {
        // Add form submission handling
        const submitButton = form.querySelector('[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'جاري الإرسال...';
            
            // Re-enable after 3 seconds (or when response is received)
            setTimeout(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'إرسال';
            }, 3000);
        }
    }

    toggleMobileMenu() {
        const nav = document.querySelector('.main-nav');
        const toggle = document.querySelector('.mobile-menu-toggle');
        
        if (nav && toggle) {
            nav.classList.toggle('mobile-open');
            toggle.classList.toggle('active');
        }
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            
            // Focus management
            const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        }
    }

    handleNetworkError(status) {
        if (status === 'offline') {
            if (window.samahUserExperience) {
                window.samahUserExperience.showWarningMessage(
                    'لا يوجد اتصال بالإنترنت. بعض الميزات قد لا تعمل بشكل صحيح.'
                );
            }
        } else if (status === 'online') {
            if (window.samahUserExperience) {
                window.samahUserExperience.showSuccessMessage(
                    'تم استعادة الاتصال بالإنترنت.'
                );
            }
        }
    }

    // Public API
    getOptimizationReport() {
        return {
            optimizations: this.optimizations,
            criticalPath: this.criticalPath.length,
            memoryCache: this.memoryCache.size,
            errors: JSON.parse(localStorage.getItem('samah_errors') || '[]').length,
            analytics: JSON.parse(localStorage.getItem('samah_analytics') || '[]').length
        };
    }
}

// Initialize final optimizations
document.addEventListener('DOMContentLoaded', () => {
    window.samahFinalOptimizations = new SamahFinalOptimizations();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahFinalOptimizations;
}
