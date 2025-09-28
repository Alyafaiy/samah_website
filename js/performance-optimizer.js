// Performance Optimization for Samah Platform
// تحسين الأداء لمنصة سمح

class SamahPerformanceOptimizer {
    constructor() {
        this.imageObserver = null;
        this.loadedImages = new Set();
        this.criticalResources = [];
        this.deferredResources = [];
        this.performanceMetrics = {};
        
        this.init();
    }

    init() {
        this.measureInitialLoad();
        this.setupLazyLoading();
        this.optimizeImages();
        this.preloadCriticalResources();
        this.deferNonCriticalResources();
        this.setupServiceWorker();
        this.optimizeScrolling();
        this.setupResourceHints();
        this.monitorPerformance();
    }

    measureInitialLoad() {
        // Measure page load performance
        window.addEventListener('load', () => {
            const navigation = performance.getEntriesByType('navigation')[0];
            const paint = performance.getEntriesByType('paint');
            
            this.performanceMetrics = {
                domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
                firstPaint: paint.find(p => p.name === 'first-paint')?.startTime || 0,
                firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0,
                totalLoadTime: navigation.loadEventEnd - navigation.fetchStart
            };

            this.reportPerformanceMetrics();
        });
    }

    setupLazyLoading() {
        // Lazy load images
        if ('IntersectionObserver' in window) {
            this.imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.loadImage(entry.target);
                        this.imageObserver.unobserve(entry.target);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            // Observe all images with data-src
            document.querySelectorAll('img[data-src]').forEach(img => {
                this.imageObserver.observe(img);
            });
        } else {
            // Fallback for browsers without IntersectionObserver
            document.querySelectorAll('img[data-src]').forEach(img => {
                this.loadImage(img);
            });
        }
    }

    loadImage(img) {
        if (this.loadedImages.has(img)) return;

        const src = img.dataset.src;
        if (!src) return;

        // Create a new image to preload
        const imageLoader = new Image();
        
        imageLoader.onload = () => {
            img.src = src;
            img.classList.add('loaded');
            this.loadedImages.add(img);
            
            // Remove data-src to prevent reloading
            img.removeAttribute('data-src');
        };

        imageLoader.onerror = () => {
            img.classList.add('error');
            console.warn('Failed to load image:', src);
        };

        imageLoader.src = src;
    }

    optimizeImages() {
        // Convert images to WebP format if supported
        const supportsWebP = this.checkWebPSupport();
        
        if (supportsWebP) {
            document.querySelectorAll('img[data-webp]').forEach(img => {
                const webpSrc = img.dataset.webp;
                if (webpSrc) {
                    img.dataset.src = webpSrc;
                }
            });
        }

        // Add responsive image loading
        this.setupResponsiveImages();
    }

    checkWebPSupport() {
        return new Promise((resolve) => {
            const webP = new Image();
            webP.onload = webP.onerror = () => {
                resolve(webP.height === 2);
            };
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }

    setupResponsiveImages() {
        // Setup responsive images based on device pixel ratio and viewport
        const pixelRatio = window.devicePixelRatio || 1;
        const viewportWidth = window.innerWidth;

        document.querySelectorAll('img[data-sizes]').forEach(img => {
            const sizes = JSON.parse(img.dataset.sizes);
            let selectedSrc = sizes.default;

            // Select appropriate image size
            if (viewportWidth <= 480 && sizes.small) {
                selectedSrc = sizes.small;
            } else if (viewportWidth <= 768 && sizes.medium) {
                selectedSrc = sizes.medium;
            } else if (viewportWidth <= 1200 && sizes.large) {
                selectedSrc = sizes.large;
            }

            // Adjust for high DPI displays
            if (pixelRatio > 1 && sizes[selectedSrc + '@2x']) {
                selectedSrc = sizes[selectedSrc + '@2x'];
            }

            img.dataset.src = selectedSrc;
        });
    }

    preloadCriticalResources() {
        // Preload critical CSS and fonts
        this.criticalResources = [
            { href: 'css/style.css', as: 'style' },
            { href: 'css/navigation.css', as: 'style' },
            { href: 'css/responsive.css', as: 'style' },
            { href: 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&display=swap', as: 'style' },
            { href: 'js/navigation.js', as: 'script' },
            { href: 'js/script.js', as: 'script' }
        ];

        this.criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource.href;
            link.as = resource.as;
            if (resource.as === 'style') {
                link.onload = () => {
                    link.rel = 'stylesheet';
                };
            }
            document.head.appendChild(link);
        });
    }

    deferNonCriticalResources() {
        // Defer non-critical JavaScript
        this.deferredResources = [
            'js/analytics.js',
            'js/chat.js',
            'js/social-sharing.js'
        ];

        // Load deferred resources after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.deferredResources.forEach(src => {
                    const script = document.createElement('script');
                    script.src = src;
                    script.async = true;
                    document.body.appendChild(script);
                });
            }, 1000);
        });
    }

    setupServiceWorker() {
        // Register service worker for caching
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }

    optimizeScrolling() {
        // Optimize scroll performance
        let ticking = false;

        const optimizedScroll = () => {
            // Update scroll-dependent elements
            this.updateScrollElements();
            ticking = false;
        };

        const requestScrollUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(optimizedScroll);
                ticking = true;
            }
        };

        // Use passive event listeners for better performance
        window.addEventListener('scroll', requestScrollUpdate, { passive: true });
        window.addEventListener('resize', requestScrollUpdate, { passive: true });
    }

    updateScrollElements() {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;

        // Update elements that depend on scroll position
        document.querySelectorAll('[data-scroll-effect]').forEach(element => {
            const effect = element.dataset.scrollEffect;
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrollY;
            const elementHeight = rect.height;

            // Calculate visibility percentage
            const visibilityStart = elementTop - windowHeight;
            const visibilityEnd = elementTop + elementHeight;
            const visibilityRange = visibilityEnd - visibilityStart;
            const currentPosition = scrollY + windowHeight - visibilityStart;
            const visibilityPercentage = Math.max(0, Math.min(1, currentPosition / visibilityRange));

            // Apply scroll effects
            switch (effect) {
                case 'fade':
                    element.style.opacity = visibilityPercentage;
                    break;
                case 'slide-up':
                    element.style.transform = `translateY(${(1 - visibilityPercentage) * 50}px)`;
                    element.style.opacity = visibilityPercentage;
                    break;
                case 'parallax':
                    element.style.transform = `translateY(${scrollY * 0.5}px)`;
                    break;
            }
        });
    }

    setupResourceHints() {
        // Add DNS prefetch for external resources
        const externalDomains = [
            'fonts.googleapis.com',
            'fonts.gstatic.com',
            'cdnjs.cloudflare.com'
        ];

        externalDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = `//${domain}`;
            document.head.appendChild(link);
        });

        // Preconnect to critical external resources
        const criticalDomains = [
            'fonts.googleapis.com',
            'fonts.gstatic.com'
        ];

        criticalDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = `https://${domain}`;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    monitorPerformance() {
        // Monitor ongoing performance
        if ('PerformanceObserver' in window) {
            // Monitor Largest Contentful Paint
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.performanceMetrics.largestContentfulPaint = lastEntry.startTime;
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // Monitor First Input Delay
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.performanceMetrics.firstInputDelay = entry.processingStart - entry.startTime;
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });

            // Monitor Cumulative Layout Shift
            let clsValue = 0;
            const clsObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                this.performanceMetrics.cumulativeLayoutShift = clsValue;
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }

        // Report performance metrics periodically
        setInterval(() => {
            this.reportPerformanceMetrics();
        }, 30000); // Every 30 seconds
    }

    reportPerformanceMetrics() {
        // Store performance metrics in localStorage for analytics
        const metrics = {
            ...this.performanceMetrics,
            timestamp: Date.now(),
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            connection: navigator.connection ? {
                effectiveType: navigator.connection.effectiveType,
                downlink: navigator.connection.downlink,
                rtt: navigator.connection.rtt
            } : null
        };

        // Store in localStorage
        const storedMetrics = JSON.parse(localStorage.getItem('samah_performance_metrics') || '[]');
        storedMetrics.push(metrics);
        
        // Keep only last 10 measurements
        if (storedMetrics.length > 10) {
            storedMetrics.shift();
        }
        
        localStorage.setItem('samah_performance_metrics', JSON.stringify(storedMetrics));

        // Log to console in development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('Performance Metrics:', metrics);
        }
    }

    // Public methods for manual optimization
    optimizeForMobile() {
        // Additional mobile-specific optimizations
        if (window.innerWidth <= 768) {
            // Reduce image quality for mobile
            document.querySelectorAll('img').forEach(img => {
                if (img.dataset.mobileSrc) {
                    img.src = img.dataset.mobileSrc;
                }
            });

            // Disable expensive animations on mobile
            document.body.classList.add('mobile-optimized');
        }
    }

    prefetchNextPage(url) {
        // Prefetch next page resources
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }

    getPerformanceReport() {
        return {
            metrics: this.performanceMetrics,
            loadedImages: this.loadedImages.size,
            criticalResources: this.criticalResources.length,
            deferredResources: this.deferredResources.length,
            recommendations: this.generateRecommendations()
        };
    }

    generateRecommendations() {
        const recommendations = [];
        
        if (this.performanceMetrics.totalLoadTime > 3000) {
            recommendations.push('Consider optimizing images and reducing resource sizes');
        }
        
        if (this.performanceMetrics.firstContentfulPaint > 2500) {
            recommendations.push('Optimize critical rendering path');
        }
        
        if (this.performanceMetrics.cumulativeLayoutShift > 0.1) {
            recommendations.push('Reduce layout shifts by specifying image dimensions');
        }
        
        return recommendations;
    }
}

// Initialize performance optimizer
document.addEventListener('DOMContentLoaded', () => {
    window.samahPerformanceOptimizer = new SamahPerformanceOptimizer();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahPerformanceOptimizer;
}
