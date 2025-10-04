// معالج الأخطاء المحسن لمنصة سمح
class SamahErrorHandler {
    constructor() {
        this.errors = [];
        this.init();
    }

    init() {
        this.setupGlobalErrorHandling();
        this.setupResourceErrorHandling();
        this.setupPromiseErrorHandling();
        this.preventDefaultErrors();
    }

    setupGlobalErrorHandling() {
        window.addEventListener('error', (event) => {
            this.handleError({
                type: 'JavaScript Error',
                message: event.message,
                filename: event.filename,
                line: event.lineno,
                column: event.colno,
                stack: event.error ? event.error.stack : null
            });
            
            // منع عرض الأخطاء في وحدة التحكم
            event.preventDefault();
            return true;
        });
    }

    setupResourceErrorHandling() {
        window.addEventListener('error', (event) => {
            if (event.target !== window) {
                this.handleResourceError({
                    type: 'Resource Error',
                    element: event.target.tagName,
                    source: event.target.src || event.target.href,
                    message: `Failed to load ${event.target.tagName.toLowerCase()}`
                });
                
                // منع عرض الأخطاء في وحدة التحكم
                event.preventDefault();
                return true;
            }
        }, true);
    }

    setupPromiseErrorHandling() {
        window.addEventListener('unhandledrejection', (event) => {
            this.handleError({
                type: 'Promise Rejection',
                message: event.reason ? event.reason.toString() : 'Unknown promise rejection',
                stack: event.reason ? event.reason.stack : null
            });
            
            // منع عرض الأخطاء في وحدة التحكم
            event.preventDefault();
        });
    }

    preventDefaultErrors() {
        // منع عرض رسائل الخطأ الافتراضية
        const originalConsoleError = console.error;
        console.error = (...args) => {
            // تسجيل الأخطاء داخلياً فقط
            this.logErrorSilently(args.join(' '));
        };

        const originalConsoleWarn = console.warn;
        console.warn = (...args) => {
            // تسجيل التحذيرات داخلياً فقط
            this.logWarningSilently(args.join(' '));
        };
    }

    handleError(errorInfo) {
        this.errors.push({
            ...errorInfo,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        });

        // تسجيل الخطأ داخلياً فقط
        this.logErrorSilently(errorInfo.message);
        
        // محاولة الاستمرار في العمل
        this.attemptRecovery(errorInfo);
    }

    handleResourceError(errorInfo) {
        this.errors.push({
            ...errorInfo,
            timestamp: new Date().toISOString(),
            url: window.location.href
        });

        // محاولة تحميل مورد بديل
        this.loadFallbackResource(errorInfo);
    }

    logErrorSilently(message) {
        // تسجيل الخطأ في التخزين المحلي فقط
        try {
            const errors = JSON.parse(localStorage.getItem('samah_errors') || '[]');
            errors.push({
                message,
                timestamp: new Date().toISOString()
            });
            
            // الاحتفاظ بآخر 50 خطأ فقط
            if (errors.length > 50) {
                errors.splice(0, errors.length - 50);
            }
            
            localStorage.setItem('samah_errors', JSON.stringify(errors));
        } catch (e) {
            // تجاهل أخطاء التخزين المحلي
        }
    }

    logWarningSilently(message) {
        // تسجيل التحذير في التخزين المحلي فقط
        try {
            const warnings = JSON.parse(localStorage.getItem('samah_warnings') || '[]');
            warnings.push({
                message,
                timestamp: new Date().toISOString()
            });
            
            // الاحتفاظ بآخر 30 تحذير فقط
            if (warnings.length > 30) {
                warnings.splice(0, warnings.length - 30);
            }
            
            localStorage.setItem('samah_warnings', JSON.stringify(warnings));
        } catch (e) {
            // تجاهل أخطاء التخزين المحلي
        }
    }

    attemptRecovery(errorInfo) {
        // محاولة إعادة تحميل الموارد المفقودة
        if (errorInfo.type === 'Resource Error') {
            setTimeout(() => {
                this.retryResourceLoad(errorInfo.source);
            }, 1000);
        }

        // محاولة إعادة تهيئة الوظائف المعطلة
        if (errorInfo.message && errorInfo.message.includes('undefined')) {
            setTimeout(() => {
                this.reinitializeFeatures();
            }, 500);
        }
    }

    loadFallbackResource(errorInfo) {
        const element = document.querySelector(`[src="${errorInfo.source}"], [href="${errorInfo.source}"]`);
        if (element) {
            // إخفاء العنصر المعطل
            element.style.display = 'none';
            
            // محاولة تحميل مورد بديل
            if (errorInfo.element === 'IMG') {
                element.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPtmE2Kcg2YrZiNis2K8g2LXZiNix2Kk8L3RleHQ+PC9zdmc+';
                element.style.display = 'block';
            }
        }
    }

    retryResourceLoad(source) {
        const element = document.querySelector(`[src="${source}"], [href="${source}"]`);
        if (element) {
            const newSource = source + (source.includes('?') ? '&' : '?') + 'retry=' + Date.now();
            if (element.src) {
                element.src = newSource;
            } else if (element.href) {
                element.href = newSource;
            }
        }
    }

    reinitializeFeatures() {
        // إعادة تهيئة الميزات الأساسية
        try {
            if (typeof initializeNavigation === 'function') {
                initializeNavigation();
            }
            if (typeof initializeDarkMode === 'function') {
                initializeDarkMode();
            }
            if (typeof initializeMobileMenu === 'function') {
                initializeMobileMenu();
            }
        } catch (e) {
            this.logErrorSilently('Failed to reinitialize features: ' + e.message);
        }
    }

    getErrorReport() {
        return {
            errors: this.errors,
            localStorage: {
                errors: JSON.parse(localStorage.getItem('samah_errors') || '[]'),
                warnings: JSON.parse(localStorage.getItem('samah_warnings') || '[]')
            },
            timestamp: new Date().toISOString()
        };
    }

    clearErrors() {
        this.errors = [];
        localStorage.removeItem('samah_errors');
        localStorage.removeItem('samah_warnings');
    }
}

// تهيئة معالج الأخطاء
const samahErrorHandler = new SamahErrorHandler();

// تصدير للاستخدام العام
window.SamahErrorHandler = samahErrorHandler;
