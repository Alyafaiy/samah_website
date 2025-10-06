// ملف JavaScript مبسط لمنصة سمح
(function() {
    'use strict';
    
    // انتظار تحميل الصفحة
    document.addEventListener('DOMContentLoaded', function() {
        initializeBasicFeatures();
    });
    
    function initializeBasicFeatures() {
        try {
            setupNavigation();
            setupDarkMode();
            setupMobileMenu();
            setupSmoothScrolling();
        } catch (error) {
            // تجاهل الأخطاء بصمت
        }
    }
    
    function setupNavigation() {
        // إضافة حالة نشطة للصفحة الحالية
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.main-nav a');
        
        navLinks.forEach(function(link) {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
        
        // إعداد القوائم المنسدلة
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(function(dropdown) {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            if (toggle && menu) {
                toggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // إغلاق جميع القوائم الأخرى
                    dropdowns.forEach(function(otherDropdown) {
                        if (otherDropdown !== dropdown) {
                            otherDropdown.classList.remove('open');
                        }
                    });
                    
                    // تبديل حالة القائمة الحالية
                    dropdown.classList.toggle('open');
                });
            }
        });
        
        // إغلاق القوائم المنسدلة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown')) {
                dropdowns.forEach(function(dropdown) {
                    dropdown.classList.remove('open');
                });
            }
        });
    }
    
    function setupDarkMode() {
        const darkModeToggle = document.querySelector('.dark-mode-toggle');
        const body = document.body;
        
        if (!darkModeToggle) return;
        
        // فحص الوضع المحفوظ
        const savedMode = localStorage.getItem('darkMode');
        if (savedMode === 'true') {
            body.classList.add('dark-mode');
        }
        
        darkModeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
        });
    }
    
    function setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const mainNav = document.querySelector('.main-nav');
        
        if (!mobileToggle || !mainNav) return;
        
        mobileToggle.addEventListener('click', function() {
            mainNav.classList.toggle('mobile-open');
            mobileToggle.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!mainNav.contains(e.target) && !mobileToggle.contains(e.target)) {
                mainNav.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
            }
        });
    }
    
    function setupSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // إضافة تأثيرات بسيطة للبطاقات
    function addCardAnimations() {
        const cards = document.querySelectorAll('.product-card, .feature-card, .subscription-card');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, {
                threshold: 0.1
            });
            
            cards.forEach(function(card) {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }
    }
    
    // تشغيل الرسوم المتحركة بعد تحميل الصفحة
    window.addEventListener('load', function() {
        setTimeout(addCardAnimations, 100);
    });
    
})();
