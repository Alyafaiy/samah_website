// Performance Optimization Script for Samah B2B Platform

document.addEventListener('DOMContentLoaded', () => {
    initializePerformanceOptimizations();
});

function initializePerformanceOptimizations() {
    // Lazy loading for images
    initializeLazyLoading();
    
    // Preload critical resources
    preloadCriticalResources();
    
    // Optimize animations
    optimizeAnimations();
    
    // Cache management
    initializeCacheManagement();
    
    // Performance monitoring
    monitorPerformance();
}

// Lazy Loading Implementation
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// Preload Critical Resources
function preloadCriticalResources() {
    const criticalResources = [
        '/css/style.css',
        '/js/script.js',
        '/images/samah_logo.png'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        
        if (resource.endsWith('.css')) {
            link.as = 'style';
        } else if (resource.endsWith('.js')) {
            link.as = 'script';
        } else if (resource.match(/\.(jpg|jpeg|png|webp)$/)) {
            link.as = 'image';
        }
        
        document.head.appendChild(link);
    });
}

// Animation Optimization
function optimizeAnimations() {
    // Reduce animations for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-speed', '0.01ms');
        
        // Disable CSS animations
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Use requestAnimationFrame for smooth animations
    let ticking = false;
    
    function updateAnimations() {
        // Update any custom animations here
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }

    // Throttle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(requestTick, 10);
    });
}

// Cache Management
function initializeCacheManagement() {
    // Service Worker registration for caching
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully');
            })
            .catch(error => {
                console.log('Service Worker registration failed');
            });
    }

    // Local Storage management
    const maxCacheAge = 24 * 60 * 60 * 1000; // 24 hours
    const cacheKeys = Object.keys(localStorage);
    
    cacheKeys.forEach(key => {
        if (key.startsWith('samah_cache_')) {
            const cacheData = JSON.parse(localStorage.getItem(key));
            if (Date.now() - cacheData.timestamp > maxCacheAge) {
                localStorage.removeItem(key);
            }
        }
    });
}

// Performance Monitoring
function monitorPerformance() {
    // Core Web Vitals monitoring
    if ('PerformanceObserver' in window) {
        // Largest Contentful Paint (LCP)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.startTime);
        }).observe({ entryTypes: ['largest-contentful-paint'] });

        // First Input Delay (FID)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            entries.forEach(entry => {
                console.log('FID:', entry.processingStart - entry.startTime);
            });
        }).observe({ entryTypes: ['first-input'] });

        // Cumulative Layout Shift (CLS)
        new PerformanceObserver((entryList) => {
            let clsValue = 0;
            const entries = entryList.getEntries();
            entries.forEach(entry => {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            });
            console.log('CLS:', clsValue);
        }).observe({ entryTypes: ['layout-shift'] });
    }

    // Page load performance
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart);
        console.log('DOM Content Loaded:', perfData.domContentLoadedEventEnd - perfData.fetchStart);
        console.log('First Paint:', performance.getEntriesByType('paint')[0]?.startTime);
    });
}

// Image Optimization Utilities
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading="lazy" for native lazy loading
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }

        // Add proper alt attributes if missing
        if (!img.hasAttribute('alt')) {
            img.setAttribute('alt', 'صورة من منصة سمح');
        }

        // Optimize image dimensions
        img.addEventListener('load', function() {
            const naturalRatio = this.naturalWidth / this.naturalHeight;
            const displayRatio = this.offsetWidth / this.offsetHeight;
            
            if (Math.abs(naturalRatio - displayRatio) > 0.1) {
                console.warn('Image aspect ratio mismatch:', this.src);
            }
        });
    });
}

// Font Loading Optimization
function optimizeFonts() {
    // Preload critical fonts
    const criticalFonts = [
        'Tajawal',
        'Montserrat'
    ];

    criticalFonts.forEach(fontFamily => {
        if (document.fonts) {
            document.fonts.load(`1rem ${fontFamily}`).then(() => {
                console.log(`Font loaded: ${fontFamily}`);
            });
        }
    });

    // Font display optimization
    const style = document.createElement('style');
    style.textContent = `
        @font-face {
            font-family: 'Tajawal';
            font-display: swap;
        }
        @font-face {
            font-family: 'Montserrat';
            font-display: swap;
        }
    `;
    document.head.appendChild(style);
}

// CSS and JS Minification Check
function checkResourceOptimization() {
    const resources = document.querySelectorAll('link[rel="stylesheet"], script[src]');
    
    resources.forEach(resource => {
        const url = resource.href || resource.src;
        if (url && !url.includes('.min.') && !url.includes('localhost')) {
            console.warn('Unminified resource detected:', url);
        }
    });
}

// Initialize all optimizations
document.addEventListener('DOMContentLoaded', () => {
    optimizeImages();
    optimizeFonts();
    checkResourceOptimization();
});

// Export functions for external use
window.SamahPerformance = {
    initializeLazyLoading,
    preloadCriticalResources,
    optimizeAnimations,
    monitorPerformance,
    optimizeImages,
    optimizeFonts
};
