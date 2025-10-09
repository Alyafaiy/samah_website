// ملف JavaScript نظيف وبسيط لمنصة سمح
(function() {
    'use strict';

    // انتظار تحميل الصفحة
    document.addEventListener('DOMContentLoaded', function() {
        
        // تفعيل القوائم المنسدلة
        initDropdowns();
        
        // تفعيل الوضع المظلم
        initDarkMode();
        
        // تفعيل القائمة المحمولة
        initMobileMenu();
        
        // تفعيل التمرير السلس
        initSmoothScroll();
        
        console.log('منصة سمح - تم تحميل الصفحة بنجاح');
    });

    // تفعيل القوائم المنسدلة
    function initDropdowns() {
        const dropdowns = document.querySelectorAll('.dropdown');
        
        dropdowns.forEach(function(dropdown) {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            
            if (toggle) {
                toggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // إغلاق القوائم الأخرى
                    dropdowns.forEach(function(otherDropdown) {
                        if (otherDropdown !== dropdown) {
                            otherDropdown.classList.remove('open');
                        }
                    });
                    
                    // تبديل القائمة الحالية
                    dropdown.classList.toggle('open');
                });
            }
        });

        // إغلاق القوائم عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown')) {
                dropdowns.forEach(function(dropdown) {
                    dropdown.classList.remove('open');
                });
            }
        });
    }

    // تفعيل الوضع المظلم
    function initDarkMode() {
        const darkModeToggle = document.querySelector('[title="تبديل الوضع الليلي"]');
        
        if (darkModeToggle) {
            // تحميل الحالة المحفوظة
            const savedMode = localStorage.getItem('darkMode');
            if (savedMode === 'enabled') {
                document.body.classList.add('dark-mode');
            }
            
            darkModeToggle.addEventListener('click', function() {
                document.body.classList.toggle('dark-mode');
                
                // حفظ الحالة
                if (document.body.classList.contains('dark-mode')) {
                    localStorage.setItem('darkMode', 'enabled');
                } else {
                    localStorage.setItem('darkMode', 'disabled');
                }
            });
        }
    }

    // تفعيل القائمة المحمولة
    function initMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const mainNav = document.querySelector('.main-nav');
        
        if (mobileToggle && mainNav) {
            mobileToggle.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                mobileToggle.classList.toggle('active');
            });
        }
    }

    // تفعيل التمرير السلس
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(function(link) {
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

})();
