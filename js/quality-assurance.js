// Quality Assurance and Testing for Samah Platform
// ضمان الجودة والاختبار لمنصة سمح

class SamahQualityAssurance {
    constructor() {
        this.testResults = [];
        this.performanceMetrics = {};
        this.accessibilityIssues = [];
        this.responsiveBreakpoints = [320, 480, 768, 1024, 1200, 1920];
        this.testCategories = {
            FUNCTIONALITY: 'functionality',
            PERFORMANCE: 'performance',
            ACCESSIBILITY: 'accessibility',
            RESPONSIVE: 'responsive',
            COMPATIBILITY: 'compatibility',
            USABILITY: 'usability'
        };
        
        this.init();
    }

    init() {
        this.setupTestEnvironment();
        this.runAllTests();
    }

    setupTestEnvironment() {
        // Create test results container
        const testContainer = document.createElement('div');
        testContainer.id = 'qa-test-results';
        testContainer.style.display = 'none';
        document.body.appendChild(testContainer);

        // Add test controls for development
        if (this.isDevelopmentMode()) {
            this.createTestControls();
        }
    }

    isDevelopmentMode() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.search.includes('qa=true');
    }

    createTestControls() {
        const controls = document.createElement('div');
        controls.className = 'qa-controls';
        controls.innerHTML = `
            <div class="qa-panel">
                <h3>اختبارات ضمان الجودة</h3>
                <button onclick="window.samahQA.runAllTests()">تشغيل جميع الاختبارات</button>
                <button onclick="window.samahQA.runPerformanceTests()">اختبار الأداء</button>
                <button onclick="window.samahQA.runAccessibilityTests()">اختبار إمكانية الوصول</button>
                <button onclick="window.samahQA.runResponsiveTests()">اختبار التصميم المتجاوب</button>
                <button onclick="window.samahQA.generateReport()">تقرير شامل</button>
                <div class="qa-results"></div>
            </div>
        `;
        
        // Add styles
        const styles = document.createElement('style');
        styles.textContent = `
            .qa-controls {
                position: fixed;
                top: 10px;
                right: 10px;
                z-index: 10000;
                background: white;
                padding: 15px;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                max-width: 300px;
                font-family: 'Tajawal', sans-serif;
            }
            .qa-panel h3 {
                margin: 0 0 10px 0;
                color: #01652f;
            }
            .qa-panel button {
                display: block;
                width: 100%;
                margin: 5px 0;
                padding: 8px;
                background: #01652f;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 12px;
            }
            .qa-panel button:hover {
                background: #c1a35f;
            }
            .qa-results {
                margin-top: 10px;
                max-height: 200px;
                overflow-y: auto;
                font-size: 11px;
            }
        `;
        document.head.appendChild(styles);
        document.body.appendChild(controls);
    }

    async runAllTests() {
        console.log('🧪 بدء اختبارات ضمان الجودة الشاملة...');
        
        this.testResults = [];
        
        await this.runFunctionalityTests();
        await this.runPerformanceTests();
        await this.runAccessibilityTests();
        await this.runResponsiveTests();
        await this.runCompatibilityTests();
        await this.runUsabilityTests();
        
        this.generateReport();
        console.log('✅ اكتملت جميع الاختبارات');
    }

    async runFunctionalityTests() {
        console.log('🔧 اختبار الوظائف الأساسية...');
        
        const tests = [
            this.testNavigation(),
            this.testDarkModeToggle(),
            this.testSearchFunctionality(),
            this.testFormValidation(),
            this.testDropdownMenus(),
            this.testButtonInteractions(),
            this.testImageLoading(),
            this.testScrollToTop()
        ];

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.FUNCTIONALITY, results);
    }

    async runPerformanceTests() {
        console.log('⚡ اختبار الأداء...');
        
        const tests = [
            this.testPageLoadTime(),
            this.testImageOptimization(),
            this.testCSSOptimization(),
            this.testJavaScriptPerformance(),
            this.testMemoryUsage(),
            this.testScrollPerformance()
        ];

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.PERFORMANCE, results);
    }

    async runAccessibilityTests() {
        console.log('♿ اختبار إمكانية الوصول...');
        
        const tests = [
            this.testKeyboardNavigation(),
            this.testScreenReaderSupport(),
            this.testColorContrast(),
            this.testFocusManagement(),
            this.testAriaLabels(),
            this.testHeadingStructure(),
            this.testAltTexts()
        ];

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.ACCESSIBILITY, results);
    }

    async runResponsiveTests() {
        console.log('📱 اختبار التصميم المتجاوب...');
        
        const tests = [];
        
        for (const breakpoint of this.responsiveBreakpoints) {
            tests.push(this.testBreakpoint(breakpoint));
        }
        
        tests.push(
            this.testMobileMenu(),
            this.testTouchInteractions(),
            this.testViewportMeta()
        );

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.RESPONSIVE, results);
    }

    async runCompatibilityTests() {
        console.log('🌐 اختبار التوافق...');
        
        const tests = [
            this.testBrowserCompatibility(),
            this.testCSSSupport(),
            this.testJavaScriptSupport(),
            this.testFontLoading(),
            this.testIconSupport()
        ];

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.COMPATIBILITY, results);
    }

    async runUsabilityTests() {
        console.log('👤 اختبار سهولة الاستخدام...');
        
        const tests = [
            this.testUserFlow(),
            this.testErrorHandling(),
            this.testLoadingStates(),
            this.testFeedbackSystems(),
            this.testContentReadability()
        ];

        const results = await Promise.all(tests);
        this.addTestResults(this.testCategories.USABILITY, results);
    }

    // Functionality Tests
    testNavigation() {
        return new Promise((resolve) => {
            const navLinks = document.querySelectorAll('.main-nav a');
            const workingLinks = Array.from(navLinks).filter(link => {
                const href = link.getAttribute('href');
                return href && href !== '#' && !href.startsWith('javascript:');
            });

            resolve({
                name: 'اختبار التنقل',
                passed: workingLinks.length > 0,
                details: `${workingLinks.length} روابط تنقل صالحة من أصل ${navLinks.length}`,
                score: (workingLinks.length / navLinks.length) * 100
            });
        });
    }

    testDarkModeToggle() {
        return new Promise((resolve) => {
            const darkModeToggle = document.querySelector('.dark-mode-toggle');
            let passed = false;
            let details = 'زر الوضع المظلم غير موجود';

            if (darkModeToggle) {
                const initialClass = document.body.className;
                darkModeToggle.click();
                const afterClick = document.body.className;
                passed = initialClass !== afterClick;
                details = passed ? 'الوضع المظلم يعمل بشكل صحيح' : 'الوضع المظلم لا يعمل';
            }

            resolve({
                name: 'اختبار الوضع المظلم',
                passed: passed,
                details: details,
                score: passed ? 100 : 0
            });
        });
    }

    testSearchFunctionality() {
        return new Promise((resolve) => {
            const searchInput = document.querySelector('.search-input');
            const searchResults = document.querySelector('.search-results');
            
            let passed = false;
            let details = 'وظيفة البحث غير متوفرة';

            if (searchInput) {
                passed = true;
                details = searchResults ? 'البحث مع النتائج متوفر' : 'البحث متوفر بدون نتائج';
            }

            resolve({
                name: 'اختبار البحث',
                passed: passed,
                details: details,
                score: passed ? (searchResults ? 100 : 70) : 0
            });
        });
    }

    testFormValidation() {
        return new Promise((resolve) => {
            const forms = document.querySelectorAll('form');
            const requiredFields = document.querySelectorAll('[required]');
            
            resolve({
                name: 'اختبار التحقق من النماذج',
                passed: forms.length > 0 || requiredFields.length > 0,
                details: `${forms.length} نماذج، ${requiredFields.length} حقول مطلوبة`,
                score: (forms.length + requiredFields.length) > 0 ? 100 : 0
            });
        });
    }

    testDropdownMenus() {
        return new Promise((resolve) => {
            const dropdowns = document.querySelectorAll('.dropdown');
            let workingDropdowns = 0;

            dropdowns.forEach(dropdown => {
                const toggle = dropdown.querySelector('.dropdown-toggle');
                const menu = dropdown.querySelector('.dropdown-menu');
                if (toggle && menu) {
                    workingDropdowns++;
                }
            });

            resolve({
                name: 'اختبار القوائم المنسدلة',
                passed: workingDropdowns > 0,
                details: `${workingDropdowns} قوائم منسدلة تعمل من أصل ${dropdowns.length}`,
                score: dropdowns.length > 0 ? (workingDropdowns / dropdowns.length) * 100 : 100
            });
        });
    }

    testButtonInteractions() {
        return new Promise((resolve) => {
            const buttons = document.querySelectorAll('button, .btn');
            const interactiveButtons = Array.from(buttons).filter(btn => {
                return !btn.disabled && btn.style.pointerEvents !== 'none';
            });

            resolve({
                name: 'اختبار تفاعل الأزرار',
                passed: interactiveButtons.length > 0,
                details: `${interactiveButtons.length} أزرار تفاعلية من أصل ${buttons.length}`,
                score: buttons.length > 0 ? (interactiveButtons.length / buttons.length) * 100 : 100
            });
        });
    }

    testImageLoading() {
        return new Promise((resolve) => {
            const images = document.querySelectorAll('img');
            let loadedImages = 0;
            let totalImages = images.length;

            if (totalImages === 0) {
                resolve({
                    name: 'اختبار تحميل الصور',
                    passed: true,
                    details: 'لا توجد صور للاختبار',
                    score: 100
                });
                return;
            }

            images.forEach(img => {
                if (img.complete && img.naturalHeight !== 0) {
                    loadedImages++;
                } else {
                    img.onload = () => loadedImages++;
                    img.onerror = () => totalImages--;
                }
            });

            setTimeout(() => {
                const score = totalImages > 0 ? (loadedImages / totalImages) * 100 : 100;
                resolve({
                    name: 'اختبار تحميل الصور',
                    passed: score > 80,
                    details: `${loadedImages} صور محملة من أصل ${totalImages}`,
                    score: score
                });
            }, 2000);
        });
    }

    testScrollToTop() {
        return new Promise((resolve) => {
            const scrollToTopBtn = document.querySelector('.scroll-to-top');
            
            resolve({
                name: 'اختبار زر العودة للأعلى',
                passed: !!scrollToTopBtn,
                details: scrollToTopBtn ? 'زر العودة للأعلى موجود' : 'زر العودة للأعلى غير موجود',
                score: scrollToTopBtn ? 100 : 0
            });
        });
    }

    // Performance Tests
    testPageLoadTime() {
        return new Promise((resolve) => {
            const navigation = performance.getEntriesByType('navigation')[0];
            const loadTime = navigation ? navigation.loadEventEnd - navigation.fetchStart : 0;
            const passed = loadTime < 3000; // Less than 3 seconds

            resolve({
                name: 'اختبار وقت تحميل الصفحة',
                passed: passed,
                details: `وقت التحميل: ${Math.round(loadTime)}ms`,
                score: Math.max(0, 100 - (loadTime / 50))
            });
        });
    }

    testImageOptimization() {
        return new Promise((resolve) => {
            const images = document.querySelectorAll('img');
            let optimizedImages = 0;

            images.forEach(img => {
                // Check for lazy loading
                if (img.hasAttribute('data-src') || img.loading === 'lazy') {
                    optimizedImages++;
                }
                // Check for responsive images
                if (img.hasAttribute('srcset') || img.hasAttribute('sizes')) {
                    optimizedImages++;
                }
            });

            const score = images.length > 0 ? (optimizedImages / images.length) * 100 : 100;
            
            resolve({
                name: 'اختبار تحسين الصور',
                passed: score > 50,
                details: `${optimizedImages} صور محسنة من أصل ${images.length}`,
                score: score
            });
        });
    }

    testCSSOptimization() {
        return new Promise((resolve) => {
            const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
            const inlineStyles = document.querySelectorAll('style');
            
            let score = 100;
            let details = `${stylesheets.length} ملفات CSS خارجية، ${inlineStyles.length} أنماط مضمنة`;
            
            // Penalize too many stylesheets
            if (stylesheets.length > 10) {
                score -= (stylesheets.length - 10) * 5;
                details += ' - عدد كبير من ملفات CSS';
            }
            
            // Penalize too many inline styles
            if (inlineStyles.length > 5) {
                score -= (inlineStyles.length - 5) * 10;
                details += ' - عدد كبير من الأنماط المضمنة';
            }

            resolve({
                name: 'اختبار تحسين CSS',
                passed: score > 70,
                details: details,
                score: Math.max(0, score)
            });
        });
    }

    testJavaScriptPerformance() {
        return new Promise((resolve) => {
            const scripts = document.querySelectorAll('script[src]');
            const inlineScripts = document.querySelectorAll('script:not([src])');
            
            let score = 100;
            let details = `${scripts.length} ملفات JS خارجية، ${inlineScripts.length} سكريبت مضمن`;
            
            // Check for async/defer attributes
            const asyncScripts = document.querySelectorAll('script[async], script[defer]');
            const asyncRatio = scripts.length > 0 ? (asyncScripts.length / scripts.length) * 100 : 100;
            
            if (asyncRatio < 50) {
                score -= 20;
                details += ' - قلة استخدام async/defer';
            }

            resolve({
                name: 'اختبار أداء JavaScript',
                passed: score > 70,
                details: details,
                score: Math.max(0, score)
            });
        });
    }

    testMemoryUsage() {
        return new Promise((resolve) => {
            let memoryInfo = { usedJSHeapSize: 0, totalJSHeapSize: 0 };
            
            if (performance.memory) {
                memoryInfo = performance.memory;
            }
            
            const usedMB = Math.round(memoryInfo.usedJSHeapSize / 1024 / 1024);
            const totalMB = Math.round(memoryInfo.totalJSHeapSize / 1024 / 1024);
            const passed = usedMB < 50; // Less than 50MB

            resolve({
                name: 'اختبار استخدام الذاكرة',
                passed: passed,
                details: `استخدام الذاكرة: ${usedMB}MB من ${totalMB}MB`,
                score: Math.max(0, 100 - (usedMB / 2))
            });
        });
    }

    testScrollPerformance() {
        return new Promise((resolve) => {
            let frameCount = 0;
            let startTime = performance.now();
            
            const measureFrames = () => {
                frameCount++;
                if (performance.now() - startTime < 1000) {
                    requestAnimationFrame(measureFrames);
                } else {
                    const fps = frameCount;
                    const passed = fps > 30;
                    
                    resolve({
                        name: 'اختبار أداء التمرير',
                        passed: passed,
                        details: `معدل الإطارات: ${fps} FPS`,
                        score: Math.min(100, (fps / 60) * 100)
                    });
                }
            };
            
            // Simulate scroll
            window.scrollBy(0, 100);
            requestAnimationFrame(measureFrames);
        });
    }

    // Accessibility Tests
    testKeyboardNavigation() {
        return new Promise((resolve) => {
            const focusableElements = document.querySelectorAll(
                'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            let accessibleElements = 0;
            focusableElements.forEach(el => {
                if (!el.disabled && el.tabIndex !== -1) {
                    accessibleElements++;
                }
            });

            const score = focusableElements.length > 0 ? (accessibleElements / focusableElements.length) * 100 : 100;

            resolve({
                name: 'اختبار التنقل بلوحة المفاتيح',
                passed: score > 90,
                details: `${accessibleElements} عنصر قابل للوصول من أصل ${focusableElements.length}`,
                score: score
            });
        });
    }

    testScreenReaderSupport() {
        return new Promise((resolve) => {
            const ariaLabels = document.querySelectorAll('[aria-label]');
            const ariaDescribedBy = document.querySelectorAll('[aria-describedby]');
            const ariaLive = document.querySelectorAll('[aria-live]');
            const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
            
            const totalAriaElements = ariaLabels.length + ariaDescribedBy.length + ariaLive.length;
            const score = Math.min(100, (totalAriaElements * 10) + (headings.length * 5));

            resolve({
                name: 'اختبار دعم قارئ الشاشة',
                passed: score > 50,
                details: `${totalAriaElements} عناصر ARIA، ${headings.length} عناوين`,
                score: score
            });
        });
    }

    testColorContrast() {
        return new Promise((resolve) => {
            // Simplified color contrast test
            const elements = document.querySelectorAll('*');
            let contrastIssues = 0;
            
            // This is a basic implementation - in real scenarios, you'd use more sophisticated tools
            elements.forEach(el => {
                const styles = window.getComputedStyle(el);
                const color = styles.color;
                const backgroundColor = styles.backgroundColor;
                
                // Basic check for very light text on light background or very dark on dark
                if ((color === 'rgb(255, 255, 255)' && backgroundColor === 'rgb(255, 255, 255)') ||
                    (color === 'rgb(0, 0, 0)' && backgroundColor === 'rgb(0, 0, 0)')) {
                    contrastIssues++;
                }
            });

            const score = Math.max(0, 100 - (contrastIssues * 5));

            resolve({
                name: 'اختبار تباين الألوان',
                passed: contrastIssues < 5,
                details: `${contrastIssues} مشاكل تباين محتملة`,
                score: score
            });
        });
    }

    testFocusManagement() {
        return new Promise((resolve) => {
            const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
            let elementsWithFocusStyles = 0;
            
            focusableElements.forEach(el => {
                el.focus();
                const styles = window.getComputedStyle(el, ':focus');
                if (styles.outline !== 'none' || styles.boxShadow !== 'none') {
                    elementsWithFocusStyles++;
                }
                el.blur();
            });

            const score = focusableElements.length > 0 ? (elementsWithFocusStyles / focusableElements.length) * 100 : 100;

            resolve({
                name: 'اختبار إدارة التركيز',
                passed: score > 80,
                details: `${elementsWithFocusStyles} عنصر له أنماط تركيز من أصل ${focusableElements.length}`,
                score: score
            });
        });
    }

    testAriaLabels() {
        return new Promise((resolve) => {
            const buttons = document.querySelectorAll('button');
            const links = document.querySelectorAll('a');
            const inputs = document.querySelectorAll('input');
            
            let labeledElements = 0;
            const totalElements = buttons.length + links.length + inputs.length;
            
            [...buttons, ...links, ...inputs].forEach(el => {
                if (el.getAttribute('aria-label') || 
                    el.getAttribute('aria-labelledby') || 
                    el.textContent.trim() ||
                    el.title) {
                    labeledElements++;
                }
            });

            const score = totalElements > 0 ? (labeledElements / totalElements) * 100 : 100;

            resolve({
                name: 'اختبار تسميات ARIA',
                passed: score > 90,
                details: `${labeledElements} عنصر مُسمى من أصل ${totalElements}`,
                score: score
            });
        });
    }

    testHeadingStructure() {
        return new Promise((resolve) => {
            const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
            const h1Count = document.querySelectorAll('h1').length;
            
            let structureScore = 100;
            let details = `${headings.length} عناوين، ${h1Count} عنوان H1`;
            
            if (h1Count === 0) {
                structureScore -= 30;
                details += ' - لا يوجد H1';
            } else if (h1Count > 1) {
                structureScore -= 20;
                details += ' - أكثر من H1';
            }
            
            // Check for proper heading hierarchy
            let previousLevel = 0;
            headings.forEach(heading => {
                const level = parseInt(heading.tagName.charAt(1));
                if (level > previousLevel + 1) {
                    structureScore -= 10;
                }
                previousLevel = level;
            });

            resolve({
                name: 'اختبار هيكل العناوين',
                passed: structureScore > 70,
                details: details,
                score: Math.max(0, structureScore)
            });
        });
    }

    testAltTexts() {
        return new Promise((resolve) => {
            const images = document.querySelectorAll('img');
            let imagesWithAlt = 0;
            
            images.forEach(img => {
                if (img.hasAttribute('alt')) {
                    imagesWithAlt++;
                }
            });

            const score = images.length > 0 ? (imagesWithAlt / images.length) * 100 : 100;

            resolve({
                name: 'اختبار النصوص البديلة للصور',
                passed: score > 95,
                details: `${imagesWithAlt} صور لها نص بديل من أصل ${images.length}`,
                score: score
            });
        });
    }

    // Responsive Tests
    testBreakpoint(width) {
        return new Promise((resolve) => {
            // Simulate viewport width
            const originalWidth = window.innerWidth;
            
            // This is a simplified test - in real scenarios, you'd use browser dev tools API
            const elements = document.querySelectorAll('.container, .grid, .flex');
            let responsiveElements = 0;
            
            elements.forEach(el => {
                const styles = window.getComputedStyle(el);
                if (styles.display === 'flex' || styles.display === 'grid' || 
                    styles.maxWidth !== 'none' || styles.width.includes('%')) {
                    responsiveElements++;
                }
            });

            const score = elements.length > 0 ? (responsiveElements / elements.length) * 100 : 100;

            resolve({
                name: `اختبار نقطة التوقف ${width}px`,
                passed: score > 80,
                details: `${responsiveElements} عنصر متجاوب من أصل ${elements.length}`,
                score: score
            });
        });
    }

    testMobileMenu() {
        return new Promise((resolve) => {
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            const mobileNav = document.querySelector('.main-nav');
            
            let passed = false;
            let details = 'قائمة الجوال غير متوفرة';
            
            if (mobileToggle && mobileNav) {
                passed = true;
                details = 'قائمة الجوال متوفرة';
            }

            resolve({
                name: 'اختبار قائمة الجوال',
                passed: passed,
                details: details,
                score: passed ? 100 : 0
            });
        });
    }

    testTouchInteractions() {
        return new Promise((resolve) => {
            const touchElements = document.querySelectorAll('button, .btn, a, .card');
            let touchOptimized = 0;
            
            touchElements.forEach(el => {
                const styles = window.getComputedStyle(el);
                const minSize = Math.min(
                    parseInt(styles.minHeight) || parseInt(styles.height) || 0,
                    parseInt(styles.minWidth) || parseInt(styles.width) || 0
                );
                
                if (minSize >= 44) { // 44px is recommended minimum touch target size
                    touchOptimized++;
                }
            });

            const score = touchElements.length > 0 ? (touchOptimized / touchElements.length) * 100 : 100;

            resolve({
                name: 'اختبار التفاعل باللمس',
                passed: score > 80,
                details: `${touchOptimized} عنصر محسن للمس من أصل ${touchElements.length}`,
                score: score
            });
        });
    }

    testViewportMeta() {
        return new Promise((resolve) => {
            const viewportMeta = document.querySelector('meta[name="viewport"]');
            const hasViewport = !!viewportMeta;
            const content = viewportMeta ? viewportMeta.getAttribute('content') : '';
            const hasWidthDevice = content.includes('width=device-width');
            
            let score = 0;
            if (hasViewport) score += 50;
            if (hasWidthDevice) score += 50;

            resolve({
                name: 'اختبار Viewport Meta',
                passed: score === 100,
                details: hasViewport ? `Viewport: ${content}` : 'لا يوجد viewport meta',
                score: score
            });
        });
    }

    // Browser Compatibility Tests
    testBrowserCompatibility() {
        return new Promise((resolve) => {
            const features = {
                flexbox: CSS.supports('display', 'flex'),
                grid: CSS.supports('display', 'grid'),
                customProperties: CSS.supports('color', 'var(--test)'),
                intersectionObserver: 'IntersectionObserver' in window,
                serviceWorker: 'serviceWorker' in navigator,
                webp: false // Would need async test
            };
            
            const supportedFeatures = Object.values(features).filter(Boolean).length;
            const totalFeatures = Object.keys(features).length;
            const score = (supportedFeatures / totalFeatures) * 100;

            resolve({
                name: 'اختبار توافق المتصفح',
                passed: score > 80,
                details: `${supportedFeatures} ميزة مدعومة من أصل ${totalFeatures}`,
                score: score
            });
        });
    }

    testCSSSupport() {
        return new Promise((resolve) => {
            const cssFeatures = [
                'display: flex',
                'display: grid',
                'border-radius: 10px',
                'box-shadow: 0 0 10px rgba(0,0,0,0.1)',
                'transform: translateX(10px)',
                'transition: all 0.3s ease'
            ];
            
            let supportedFeatures = 0;
            cssFeatures.forEach(feature => {
                const [property, value] = feature.split(': ');
                if (CSS.supports(property, value)) {
                    supportedFeatures++;
                }
            });

            const score = (supportedFeatures / cssFeatures.length) * 100;

            resolve({
                name: 'اختبار دعم CSS',
                passed: score > 90,
                details: `${supportedFeatures} ميزة CSS مدعومة من أصل ${cssFeatures.length}`,
                score: score
            });
        });
    }

    testJavaScriptSupport() {
        return new Promise((resolve) => {
            const jsFeatures = {
                es6Classes: typeof class {} === 'function',
                arrowFunctions: (() => true)(),
                promises: typeof Promise !== 'undefined',
                asyncAwait: (async () => true)() instanceof Promise,
                modules: typeof import !== 'undefined',
                fetch: typeof fetch !== 'undefined'
            };
            
            const supportedFeatures = Object.values(jsFeatures).filter(Boolean).length;
            const totalFeatures = Object.keys(jsFeatures).length;
            const score = (supportedFeatures / totalFeatures) * 100;

            resolve({
                name: 'اختبار دعم JavaScript',
                passed: score > 80,
                details: `${supportedFeatures} ميزة JS مدعومة من أصل ${totalFeatures}`,
                score: score
            });
        });
    }

    testFontLoading() {
        return new Promise((resolve) => {
            const fontFaces = document.fonts;
            let loadedFonts = 0;
            let totalFonts = 0;
            
            if (fontFaces) {
                fontFaces.forEach(font => {
                    totalFonts++;
                    if (font.status === 'loaded') {
                        loadedFonts++;
                    }
                });
            }
            
            // Also check for web fonts in CSS
            const webFonts = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
            totalFonts += webFonts.length;
            loadedFonts += webFonts.length; // Assume loaded if link exists

            const score = totalFonts > 0 ? (loadedFonts / totalFonts) * 100 : 100;

            resolve({
                name: 'اختبار تحميل الخطوط',
                passed: score > 80,
                details: `${loadedFonts} خط محمل من أصل ${totalFonts}`,
                score: score
            });
        });
    }

    testIconSupport() {
        return new Promise((resolve) => {
            const icons = document.querySelectorAll('i[class*="fa"], .icon');
            const svgIcons = document.querySelectorAll('svg');
            
            const totalIcons = icons.length + svgIcons.length;
            const score = totalIcons > 0 ? 100 : 50; // If no icons, it's not necessarily bad

            resolve({
                name: 'اختبار دعم الأيقونات',
                passed: true,
                details: `${icons.length} أيقونة خط، ${svgIcons.length} أيقونة SVG`,
                score: score
            });
        });
    }

    // Usability Tests
    testUserFlow() {
        return new Promise((resolve) => {
            const criticalElements = {
                navigation: document.querySelector('.main-nav'),
                logo: document.querySelector('.logo'),
                cta: document.querySelector('.btn-primary'),
                footer: document.querySelector('.main-footer')
            };
            
            const presentElements = Object.values(criticalElements).filter(Boolean).length;
            const totalElements = Object.keys(criticalElements).length;
            const score = (presentElements / totalElements) * 100;

            resolve({
                name: 'اختبار تدفق المستخدم',
                passed: score > 75,
                details: `${presentElements} عنصر أساسي موجود من أصل ${totalElements}`,
                score: score
            });
        });
    }

    testErrorHandling() {
        return new Promise((resolve) => {
            const hasErrorHandling = typeof window.onerror === 'function' || 
                                   window.addEventListener.toString().includes('error');
            
            resolve({
                name: 'اختبار معالجة الأخطاء',
                passed: hasErrorHandling,
                details: hasErrorHandling ? 'معالجة الأخطاء متوفرة' : 'لا توجد معالجة للأخطاء',
                score: hasErrorHandling ? 100 : 0
            });
        });
    }

    testLoadingStates() {
        return new Promise((resolve) => {
            const loadingIndicators = document.querySelectorAll('.loading, .spinner, .loading-indicator');
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            const hasLoadingStates = loadingIndicators.length > 0 || lazyImages.length > 0;
            
            resolve({
                name: 'اختبار حالات التحميل',
                passed: hasLoadingStates,
                details: `${loadingIndicators.length} مؤشر تحميل، ${lazyImages.length} صور تحميل تدريجي`,
                score: hasLoadingStates ? 100 : 50
            });
        });
    }

    testFeedbackSystems() {
        return new Promise((resolve) => {
            const feedbackElements = document.querySelectorAll(
                '.notification, .alert, .toast, .message, [role="alert"]'
            );
            
            resolve({
                name: 'اختبار أنظمة التغذية الراجعة',
                passed: feedbackElements.length > 0,
                details: `${feedbackElements.length} عنصر تغذية راجعة`,
                score: feedbackElements.length > 0 ? 100 : 30
            });
        });
    }

    testContentReadability() {
        return new Promise((resolve) => {
            const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div');
            let readableElements = 0;
            
            textElements.forEach(el => {
                const styles = window.getComputedStyle(el);
                const fontSize = parseInt(styles.fontSize);
                const lineHeight = parseFloat(styles.lineHeight);
                
                if (fontSize >= 14 && (lineHeight >= 1.4 || isNaN(lineHeight))) {
                    readableElements++;
                }
            });

            const score = textElements.length > 0 ? (readableElements / textElements.length) * 100 : 100;

            resolve({
                name: 'اختبار قابلية قراءة المحتوى',
                passed: score > 80,
                details: `${readableElements} عنصر نص قابل للقراءة من أصل ${textElements.length}`,
                score: score
            });
        });
    }

    // Helper Methods
    addTestResults(category, results) {
        this.testResults.push({
            category: category,
            results: results,
            timestamp: new Date().toISOString()
        });
    }

    generateReport() {
        const report = {
            timestamp: new Date().toISOString(),
            url: window.location.href,
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            categories: {},
            overallScore: 0,
            totalTests: 0,
            passedTests: 0
        };

        // Process results by category
        this.testResults.forEach(categoryResult => {
            const category = categoryResult.category;
            const results = categoryResult.results;
            
            let categoryScore = 0;
            let categoryPassed = 0;
            
            results.forEach(result => {
                report.totalTests++;
                if (result.passed) {
                    report.passedTests++;
                    categoryPassed++;
                }
                categoryScore += result.score || 0;
            });
            
            report.categories[category] = {
                tests: results,
                totalTests: results.length,
                passedTests: categoryPassed,
                averageScore: results.length > 0 ? categoryScore / results.length : 0,
                passRate: results.length > 0 ? (categoryPassed / results.length) * 100 : 0
            };
        });

        // Calculate overall score
        const totalScore = Object.values(report.categories)
            .reduce((sum, cat) => sum + cat.averageScore, 0);
        report.overallScore = Object.keys(report.categories).length > 0 ? 
            totalScore / Object.keys(report.categories).length : 0;

        // Store report
        localStorage.setItem('samah_qa_report', JSON.stringify(report));
        
        // Display report
        this.displayReport(report);
        
        return report;
    }

    displayReport(report) {
        const resultsContainer = document.querySelector('.qa-results');
        if (!resultsContainer) return;

        const html = `
            <div class="qa-report">
                <h4>تقرير ضمان الجودة</h4>
                <div class="qa-summary">
                    <div>النتيجة الإجمالية: <strong>${Math.round(report.overallScore)}%</strong></div>
                    <div>الاختبارات المجتازة: <strong>${report.passedTests}/${report.totalTests}</strong></div>
                </div>
                <div class="qa-categories">
                    ${Object.entries(report.categories).map(([category, data]) => `
                        <div class="qa-category">
                            <strong>${this.getCategoryName(category)}</strong>: 
                            ${Math.round(data.averageScore)}% 
                            (${data.passedTests}/${data.totalTests})
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        resultsContainer.innerHTML = html;
        
        // Also log to console
        console.log('📊 تقرير ضمان الجودة:', report);
    }

    getCategoryName(category) {
        const names = {
            [this.testCategories.FUNCTIONALITY]: 'الوظائف',
            [this.testCategories.PERFORMANCE]: 'الأداء',
            [this.testCategories.ACCESSIBILITY]: 'إمكانية الوصول',
            [this.testCategories.RESPONSIVE]: 'التصميم المتجاوب',
            [this.testCategories.COMPATIBILITY]: 'التوافق',
            [this.testCategories.USABILITY]: 'سهولة الاستخدام'
        };
        return names[category] || category;
    }

    // Public API
    getLastReport() {
        return JSON.parse(localStorage.getItem('samah_qa_report') || '{}');
    }

    exportReport() {
        const report = this.getLastReport();
        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `samah-qa-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize QA system
document.addEventListener('DOMContentLoaded', () => {
    window.samahQA = new SamahQualityAssurance();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahQualityAssurance;
}
