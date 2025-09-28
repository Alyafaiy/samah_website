// Enhanced Navigation System for Samah Platform
// تحسين نظام التنقل لمنصة سمح

class SamahNavigation {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.navigationHistory = [];
        this.init();
    }

    init() {
        this.setupMainNavigation();
        this.setupDropdownMenus();
        this.setupBreadcrumbs();
        this.setupMobileMenu();
        this.setupSearchNavigation();
        this.trackPageVisits();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        return path.split('/').pop() || 'index.html';
    }

    setupMainNavigation() {
        const navLinks = document.querySelectorAll('.main-nav a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // Add active state
            if (this.isCurrentPage(href)) {
                link.classList.add('active');
                link.parentElement.classList.add('active');
            }

            // Add click tracking
            link.addEventListener('click', (e) => {
                this.trackNavigation(href, link.textContent);
            });
        });
    }

    setupDropdownMenus() {
        const dropdowns = document.querySelectorAll('.dropdown');
        
        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            if (toggle && menu) {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleDropdown(dropdown);
                });

                // Close dropdown when clicking outside
                document.addEventListener('click', (e) => {
                    if (!dropdown.contains(e.target)) {
                        this.closeDropdown(dropdown);
                    }
                });
            }
        });
    }

    toggleDropdown(dropdown) {
        const isOpen = dropdown.classList.contains('open');
        
        // Close all other dropdowns
        document.querySelectorAll('.dropdown.open').forEach(d => {
            if (d !== dropdown) {
                this.closeDropdown(d);
            }
        });

        if (isOpen) {
            this.closeDropdown(dropdown);
        } else {
            this.openDropdown(dropdown);
        }
    }

    openDropdown(dropdown) {
        dropdown.classList.add('open');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.maxHeight = menu.scrollHeight + 'px';
        }
    }

    closeDropdown(dropdown) {
        dropdown.classList.remove('open');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.maxHeight = '0';
        }
    }

    setupBreadcrumbs() {
        const breadcrumbContainer = document.querySelector('.breadcrumbs');
        if (!breadcrumbContainer) return;

        const breadcrumbs = this.generateBreadcrumbs();
        breadcrumbContainer.innerHTML = breadcrumbs;
    }

    generateBreadcrumbs() {
        const pageMap = {
            'index.html': 'الرئيسية',
            'products.html': 'المنتجات',
            'product_details.html': 'تفاصيل المنتج',
            'subscription_plans.html': 'باقات الاشتراك',
            'supplier_dashboard.html': 'لوحة تحكم المورد',
            'merchant_dashboard.html': 'لوحة تحكم التاجر',
            'general_dashboard.html': 'لوحة المؤشرات العامة',
            'login.html': 'تسجيل الدخول',
            'register.html': 'إنشاء حساب',
            'cart.html': 'سلة التسوق',
            'checkout.html': 'إتمام الطلب'
        };

        const currentPageName = pageMap[this.currentPage] || 'صفحة غير معروفة';
        
        let breadcrumbs = '<a href="index.html">الرئيسية</a>';
        
        if (this.currentPage !== 'index.html') {
            breadcrumbs += ` <i class="fas fa-chevron-left"></i> <span>${currentPageName}</span>`;
        }

        return breadcrumbs;
    }

    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const mainNav = document.querySelector('.main-nav');
        
        if (mobileToggle && mainNav) {
            mobileToggle.addEventListener('click', () => {
                mainNav.classList.toggle('mobile-open');
                mobileToggle.classList.toggle('active');
            });

            // Close mobile menu when clicking on a link
            const mobileLinks = mainNav.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mainNav.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                });
            });
        }
    }

    setupSearchNavigation() {
        const searchInput = document.querySelector('.search-input');
        const searchResults = document.querySelector('.search-results');
        
        if (searchInput) {
            let searchTimeout;
            
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                const query = e.target.value.trim();
                
                if (query.length > 2) {
                    searchTimeout = setTimeout(() => {
                        this.performSearch(query);
                    }, 300);
                } else if (searchResults) {
                    searchResults.style.display = 'none';
                }
            });
        }
    }

    performSearch(query) {
        // Simulate search functionality
        const searchablePages = [
            { title: 'المنتجات', url: 'products.html', description: 'تصفح جميع المنتجات المتاحة' },
            { title: 'باقات الاشتراك', url: 'subscription_plans.html', description: 'اختر الباقة المناسبة لك' },
            { title: 'لوحة تحكم المورد', url: 'supplier_dashboard.html', description: 'إدارة منتجاتك وطلباتك' },
            { title: 'لوحة تحكم التاجر', url: 'merchant_dashboard.html', description: 'متابعة مشترياتك وطلباتك' }
        ];

        const results = searchablePages.filter(page => 
            page.title.includes(query) || page.description.includes(query)
        );

        this.displaySearchResults(results);
    }

    displaySearchResults(results) {
        const searchResults = document.querySelector('.search-results');
        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = '<div class="no-results">لا توجد نتائج</div>';
        } else {
            const resultsHTML = results.map(result => `
                <div class="search-result-item">
                    <a href="${result.url}">
                        <h4>${result.title}</h4>
                        <p>${result.description}</p>
                    </a>
                </div>
            `).join('');
            
            searchResults.innerHTML = resultsHTML;
        }

        searchResults.style.display = 'block';
    }

    trackNavigation(href, linkText) {
        const navigationData = {
            from: this.currentPage,
            to: href,
            linkText: linkText,
            timestamp: new Date().toISOString()
        };

        this.navigationHistory.push(navigationData);
        
        // Store in localStorage for analytics
        const storedHistory = JSON.parse(localStorage.getItem('samah_navigation_history') || '[]');
        storedHistory.push(navigationData);
        
        // Keep only last 50 navigation events
        if (storedHistory.length > 50) {
            storedHistory.shift();
        }
        
        localStorage.setItem('samah_navigation_history', JSON.stringify(storedHistory));
    }

    trackPageVisits() {
        const pageVisits = JSON.parse(localStorage.getItem('samah_page_visits') || '{}');
        pageVisits[this.currentPage] = (pageVisits[this.currentPage] || 0) + 1;
        localStorage.setItem('samah_page_visits', JSON.stringify(pageVisits));
    }

    isCurrentPage(href) {
        return href === this.currentPage || 
               (this.currentPage === 'index.html' && href === '/') ||
               (this.currentPage === '' && href === 'index.html');
    }

    // Quick navigation methods
    goToProducts() {
        window.location.href = 'products.html';
    }

    goToSubscriptions() {
        window.location.href = 'subscription_plans.html';
    }

    goToLogin() {
        window.location.href = 'login.html';
    }

    goToRegister() {
        window.location.href = 'register.html';
    }

    goToDashboard(userType = 'supplier') {
        const dashboardMap = {
            'supplier': 'supplier_dashboard.html',
            'merchant': 'merchant_dashboard.html',
            'admin': 'general_dashboard.html'
        };
        
        window.location.href = dashboardMap[userType] || 'supplier_dashboard.html';
    }

    // Back navigation
    goBack() {
        if (this.navigationHistory.length > 0) {
            const lastPage = this.navigationHistory[this.navigationHistory.length - 1].from;
            window.location.href = lastPage;
        } else {
            window.history.back();
        }
    }

    // Get navigation analytics
    getNavigationAnalytics() {
        return {
            currentPage: this.currentPage,
            navigationHistory: this.navigationHistory,
            pageVisits: JSON.parse(localStorage.getItem('samah_page_visits') || '{}'),
            navigationHistory: JSON.parse(localStorage.getItem('samah_navigation_history') || '[]')
        };
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.samahNavigation = new SamahNavigation();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahNavigation;
}
