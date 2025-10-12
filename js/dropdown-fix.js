// إصلاح القوائم المنسدلة لمنصة سمح
(function() {
    'use strict';

    // التأكد من تحميل الصفحة
    function initWhenReady() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }
    }

    function init() {
        console.log('تفعيل القوائم المنسدلة...');
        
        // تفعيل القوائم المنسدلة
        setupDropdowns();
        
        // إضافة أنماط CSS مباشرة إذا لم تكن موجودة
        addDropdownStyles();
    }

    function setupDropdowns() {
        // البحث عن جميع القوائم المنسدلة
        const dropdowns = document.querySelectorAll('.dropdown');
        
        if (dropdowns.length === 0) {
            console.log('لم يتم العثور على قوائم منسدلة');
            return;
        }

        console.log('تم العثور على ' + dropdowns.length + ' قائمة منسدلة');

        dropdowns.forEach(function(dropdown, index) {
            const toggle = dropdown.querySelector('.dropdown-toggle') || dropdown.querySelector('a');
            const menu = dropdown.querySelector('.dropdown-menu') || dropdown.querySelector('ul');
            
            if (toggle && menu) {
                console.log('تفعيل القائمة المنسدلة رقم ' + (index + 1));
                
                // إزالة المستمعات السابقة
                toggle.removeEventListener('click', handleDropdownClick);
                
                // إضافة مستمع جديد
                toggle.addEventListener('click', function(e) {
                    handleDropdownClick(e, dropdown, dropdowns);
                });
                
                // إضافة فئة للتمييز
                dropdown.classList.add('dropdown-active');
            }
        });

        // إغلاق القوائم عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown')) {
                closeAllDropdowns(dropdowns);
            }
        });
    }

    function handleDropdownClick(e, currentDropdown, allDropdowns) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('تم النقر على قائمة منسدلة');
        
        // إغلاق القوائم الأخرى
        allDropdowns.forEach(function(dropdown) {
            if (dropdown !== currentDropdown) {
                dropdown.classList.remove('open');
            }
        });
        
        // تبديل القائمة الحالية
        currentDropdown.classList.toggle('open');
        
        console.log('حالة القائمة: ' + (currentDropdown.classList.contains('open') ? 'مفتوحة' : 'مغلقة'));
    }

    function closeAllDropdowns(dropdowns) {
        dropdowns.forEach(function(dropdown) {
            dropdown.classList.remove('open');
        });
    }

    function addDropdownStyles() {
        // التحقق من وجود الأنماط
        if (document.querySelector('#dropdown-fix-styles')) {
            return;
        }

        const style = document.createElement('style');
        style.id = 'dropdown-fix-styles';
        style.textContent = `
            .dropdown {
                position: relative;
                display: inline-block;
            }
            
            .dropdown-menu {
                position: absolute;
                top: 100%;
                left: 0;
                background: white;
                border: 1px solid #ddd;
                border-radius: 4px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                min-width: 200px;
                z-index: 1000;
                opacity: 0;
                visibility: hidden;
                transform: translateY(-10px);
                transition: all 0.3s ease;
                list-style: none;
                padding: 0;
                margin: 0;
            }
            
            .dropdown.open .dropdown-menu {
                opacity: 1 !important;
                visibility: visible !important;
                transform: translateY(0) !important;
            }
            
            .dropdown-menu li {
                margin: 0;
                padding: 0;
            }
            
            .dropdown-menu a {
                display: block;
                padding: 10px 15px;
                color: #333;
                text-decoration: none;
                border-bottom: 1px solid #f0f0f0;
                transition: background-color 0.2s ease;
            }
            
            .dropdown-menu a:hover {
                background-color: #f8f9fa;
                color: #2c5530;
            }
            
            .dropdown-menu li:last-child a {
                border-bottom: none;
            }
            
            /* الوضع المظلم */
            .dark-mode .dropdown-menu {
                background: #2d3748;
                border-color: #4a5568;
            }
            
            .dark-mode .dropdown-menu a {
                color: #e2e8f0;
                border-bottom-color: #4a5568;
            }
            
            .dark-mode .dropdown-menu a:hover {
                background-color: #4a5568;
                color: #ffffff;
            }
        `;
        
        document.head.appendChild(style);
        console.log('تم إضافة أنماط القوائم المنسدلة');
    }

    // بدء التفعيل
    initWhenReady();

})();
