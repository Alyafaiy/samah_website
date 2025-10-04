// محمل الموارد المحسن لمنصة سمح
class SamahResourceLoader {
    constructor() {
        this.loadedResources = new Set();
        this.failedResources = new Set();
        this.retryAttempts = new Map();
        this.maxRetries = 3;
        this.init();
    }

    init() {
        this.preloadCriticalResources();
        this.setupLazyLoading();
        this.monitorResourceLoading();
    }

    preloadCriticalResources() {
        const criticalResources = [
            'css/style.css',
            'css/navigation.css',
            'css/responsive.css',
            'js/script.js',
            'js/navigation.js'
        ];

        criticalResources.forEach(resource => {
            this.loadResource(resource);
        });
    }

    loadResource(url, type = null) {
        return new Promise((resolve, reject) => {
            if (this.loadedResources.has(url)) {
                resolve(url);
                return;
            }

            const resourceType = type || this.getResourceType(url);
            let element;

            switch (resourceType) {
                case 'css':
                    element = document.createElement('link');
                    element.rel = 'stylesheet';
                    element.href = url;
                    break;
                case 'js':
                    element = document.createElement('script');
                    element.src = url;
                    element.async = false;
                    break;
                case 'img':
                    element = document.createElement('img');
                    element.src = url;
                    break;
                default:
                    reject(new Error(`Unsupported resource type: ${resourceType}`));
                    return;
            }

            element.onload = () => {
                this.loadedResources.add(url);
                this.retryAttempts.delete(url);
                resolve(url);
            };

            element.onerror = () => {
                this.handleResourceError(url, element, resolve, reject);
            };

            if (resourceType === 'css' || resourceType === 'js') {
                document.head.appendChild(element);
            }
        });
    }

    handleResourceError(url, element, resolve, reject) {
        const attempts = this.retryAttempts.get(url) || 0;
        
        if (attempts < this.maxRetries) {
            this.retryAttempts.set(url, attempts + 1);
            
            // إعادة المحاولة بعد تأخير متزايد
            setTimeout(() => {
                const newUrl = this.addCacheBuster(url);
                if (element.src) {
                    element.src = newUrl;
                } else if (element.href) {
                    element.href = newUrl;
                }
            }, Math.pow(2, attempts) * 1000);
        } else {
            this.failedResources.add(url);
            this.loadFallbackResource(url, element);
            resolve(url); // حل الوعد حتى لو فشل التحميل
        }
    }

    addCacheBuster(url) {
        const separator = url.includes('?') ? '&' : '?';
        return `${url}${separator}v=${Date.now()}`;
    }

    getResourceType(url) {
        const extension = url.split('.').pop().toLowerCase();
        switch (extension) {
            case 'css':
                return 'css';
            case 'js':
                return 'js';
            case 'jpg':
            case 'jpeg':
            case 'png':
            case 'gif':
            case 'svg':
            case 'webp':
                return 'img';
            default:
                return 'unknown';
        }
    }

    loadFallbackResource(url, element) {
        const resourceType = this.getResourceType(url);
        
        switch (resourceType) {
            case 'css':
                this.createFallbackCSS(url);
                break;
            case 'js':
                this.createFallbackJS(url);
                break;
            case 'img':
                this.createFallbackImage(element);
                break;
        }
    }

    createFallbackCSS(url) {
        const style = document.createElement('style');
        style.textContent = `
            /* Fallback styles for ${url} */
            .main-header { background: #2c5530; color: white; padding: 1rem; }
            .main-nav ul { list-style: none; display: flex; gap: 1rem; }
            .main-nav a { color: white; text-decoration: none; }
            .hero-section { background: #f8f9fa; padding: 4rem 1rem; text-align: center; }
            .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
            .btn-primary { background: #2c5530; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; }
        `;
        document.head.appendChild(style);
    }

    createFallbackJS(url) {
        const script = document.createElement('script');
        script.textContent = `
            // Fallback JavaScript for ${url}
            console.log('Fallback script loaded for ${url}');
            
            // Basic functionality
            document.addEventListener('DOMContentLoaded', function() {
                // Basic mobile menu
                const mobileToggle = document.querySelector('.mobile-menu-toggle');
                const mainNav = document.querySelector('.main-nav');
                
                if (mobileToggle && mainNav) {
                    mobileToggle.addEventListener('click', function() {
                        mainNav.classList.toggle('mobile-open');
                    });
                }
                
                // Basic dark mode
                const darkModeToggle = document.querySelector('.dark-mode-toggle');
                if (darkModeToggle) {
                    darkModeToggle.addEventListener('click', function() {
                        document.body.classList.toggle('dark-mode');
                    });
                }
            });
        `;
        document.head.appendChild(script);
    }

    createFallbackImage(element) {
        if (element && element.tagName === 'IMG') {
            element.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIiBzdHJva2U9IiNkZWUyZTYiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE2IiBmaWxsPSIjNjc4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+2LXZiNix2Kkg2LrZitixINmF2KrYp9it2Kk8L3RleHQ+PC9zdmc+';
            element.alt = 'صورة غير متاحة';
        }
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadResource(img.dataset.src, 'img').then(() => {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            imageObserver.unobserve(img);
                        });
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for browsers without IntersectionObserver
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }

    monitorResourceLoading() {
        // مراقبة تحميل الموارد الجديدة
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        this.checkNewResources(node);
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    checkNewResources(element) {
        // فحص العناصر الجديدة للموارد التي تحتاج تحميل
        if (element.tagName === 'IMG' && element.src && !this.loadedResources.has(element.src)) {
            this.loadResource(element.src, 'img').catch(() => {
                this.createFallbackImage(element);
            });
        }
        
        if (element.tagName === 'LINK' && element.rel === 'stylesheet' && !this.loadedResources.has(element.href)) {
            this.loadResource(element.href, 'css').catch(() => {
                this.createFallbackCSS(element.href);
            });
        }
        
        if (element.tagName === 'SCRIPT' && element.src && !this.loadedResources.has(element.src)) {
            this.loadResource(element.src, 'js').catch(() => {
                this.createFallbackJS(element.src);
            });
        }
    }

    getLoadingStatus() {
        return {
            loaded: Array.from(this.loadedResources),
            failed: Array.from(this.failedResources),
            retrying: Array.from(this.retryAttempts.keys())
        };
    }
}

// تهيئة محمل الموارد
const samahResourceLoader = new SamahResourceLoader();

// تصدير للاستخدام العام
window.SamahResourceLoader = samahResourceLoader;
