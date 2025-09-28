// Enhanced Dark Mode Manager for Samah Platform
// مدير الوضع المظلم المحسن لمنصة سمح

class SamahDarkModeManager {
    constructor() {
        this.themes = {
            LIGHT: 'light',
            DARK: 'dark',
            AUTO: 'auto'
        };
        
        this.currentTheme = this.getStoredTheme() || this.themes.AUTO;
        this.systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        this.transitionDuration = 300;
        
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupToggleButtons();
        this.setupSystemThemeListener();
        this.setupKeyboardShortcuts();
        this.setupThemeTransitions();
        this.trackThemeUsage();
    }

    getStoredTheme() {
        return localStorage.getItem('samah_theme_preference');
    }

    storeTheme(theme) {
        localStorage.setItem('samah_theme_preference', theme);
        
        // Also store timestamp for analytics
        const themeHistory = JSON.parse(localStorage.getItem('samah_theme_history') || '[]');
        themeHistory.push({
            theme: theme,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        });
        
        // Keep only last 20 theme changes
        if (themeHistory.length > 20) {
            themeHistory.shift();
        }
        
        localStorage.setItem('samah_theme_history', JSON.stringify(themeHistory));
    }

    applyTheme(theme) {
        const body = document.body;
        
        // Add transition class for smooth theme switching
        body.classList.add('theme-transitioning');
        
        // Remove existing theme classes
        body.classList.remove('dark-mode', 'light-mode', 'auto-theme');
        
        switch (theme) {
            case this.themes.DARK:
                body.classList.add('dark-mode');
                this.updateMetaThemeColor('#1a1a1a');
                break;
            case this.themes.LIGHT:
                body.classList.add('light-mode');
                this.updateMetaThemeColor('#ffffff');
                break;
            case this.themes.AUTO:
                body.classList.add('auto-theme');
                const prefersDark = this.systemPrefersDark.matches;
                this.updateMetaThemeColor(prefersDark ? '#1a1a1a' : '#ffffff');
                break;
        }
        
        // Update current theme
        this.currentTheme = theme;
        this.storeTheme(theme);
        
        // Update toggle buttons
        this.updateToggleButtons();
        
        // Update favicon based on theme
        this.updateFavicon();
        
        // Remove transition class after animation
        setTimeout(() => {
            body.classList.remove('theme-transitioning');
        }, this.transitionDuration);
        
        // Dispatch theme change event
        this.dispatchThemeChangeEvent(theme);
    }

    updateMetaThemeColor(color) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = color;
    }

    updateFavicon() {
        const isDark = this.isDarkMode();
        let favicon = document.querySelector('link[rel="icon"]');
        
        if (!favicon) {
            favicon = document.createElement('link');
            favicon.rel = 'icon';
            document.head.appendChild(favicon);
        }
        
        // Use different favicon for dark/light mode if available
        const faviconPath = isDark ? 'images/favicon-dark.ico' : 'images/favicon-light.ico';
        
        // Check if dark/light specific favicon exists, otherwise use default
        const img = new Image();
        img.onload = () => {
            favicon.href = faviconPath;
        };
        img.onerror = () => {
            favicon.href = 'images/favicon.ico'; // fallback
        };
        img.src = faviconPath;
    }

    setupToggleButtons() {
        // Setup main dark mode toggle
        const darkModeToggle = document.querySelector('.dark-mode-toggle');
        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', () => {
                this.toggleTheme();
                this.animateToggleButton(darkModeToggle);
            });
            
            // Update toggle button icon
            this.updateToggleButtonIcon(darkModeToggle);
        }

        // Setup theme options (if available)
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                if (theme && this.themes[theme.toUpperCase()]) {
                    this.applyTheme(this.themes[theme.toUpperCase()]);
                }
            });
        });
    }

    updateToggleButtons() {
        // Update main toggle button
        const darkModeToggle = document.querySelector('.dark-mode-toggle');
        if (darkModeToggle) {
            this.updateToggleButtonIcon(darkModeToggle);
        }

        // Update theme option buttons
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            const theme = option.dataset.theme;
            if (theme && theme.toLowerCase() === this.currentTheme) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }

    updateToggleButtonIcon(button) {
        const icon = button.querySelector('i');
        if (!icon) return;

        const isDark = this.isDarkMode();
        
        // Remove existing icon classes
        icon.classList.remove('fa-moon', 'fa-sun', 'fa-adjust');
        
        // Add appropriate icon based on current theme
        switch (this.currentTheme) {
            case this.themes.DARK:
                icon.classList.add('fa-sun');
                button.title = 'تبديل إلى الوضع النهاري';
                break;
            case this.themes.LIGHT:
                icon.classList.add('fa-moon');
                button.title = 'تبديل إلى الوضع الليلي';
                break;
            case this.themes.AUTO:
                icon.classList.add('fa-adjust');
                button.title = 'الوضع التلقائي (حسب النظام)';
                break;
        }
    }

    animateToggleButton(button) {
        button.classList.add('animating');
        setTimeout(() => {
            button.classList.remove('animating');
        }, 600);
    }

    setupSystemThemeListener() {
        this.systemPrefersDark.addEventListener('change', (e) => {
            if (this.currentTheme === this.themes.AUTO) {
                // Re-apply auto theme to reflect system change
                this.applyTheme(this.themes.AUTO);
            }
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Shift + D to toggle dark mode
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
                e.preventDefault();
                this.toggleTheme();
            }
            
            // Ctrl/Cmd + Shift + A for auto theme
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                this.applyTheme(this.themes.AUTO);
            }
        });
    }

    setupThemeTransitions() {
        // Add CSS for smooth transitions
        const style = document.createElement('style');
        style.textContent = `
            .theme-transitioning * {
                transition: background-color ${this.transitionDuration}ms ease,
                           color ${this.transitionDuration}ms ease,
                           border-color ${this.transitionDuration}ms ease,
                           box-shadow ${this.transitionDuration}ms ease !important;
            }
        `;
        document.head.appendChild(style);
    }

    toggleTheme() {
        switch (this.currentTheme) {
            case this.themes.LIGHT:
                this.applyTheme(this.themes.DARK);
                break;
            case this.themes.DARK:
                this.applyTheme(this.themes.AUTO);
                break;
            case this.themes.AUTO:
                this.applyTheme(this.themes.LIGHT);
                break;
        }
    }

    isDarkMode() {
        if (this.currentTheme === this.themes.DARK) {
            return true;
        } else if (this.currentTheme === this.themes.LIGHT) {
            return false;
        } else {
            // AUTO theme - check system preference
            return this.systemPrefersDark.matches;
        }
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    getEffectiveTheme() {
        if (this.currentTheme === this.themes.AUTO) {
            return this.systemPrefersDark.matches ? this.themes.DARK : this.themes.LIGHT;
        }
        return this.currentTheme;
    }

    dispatchThemeChangeEvent(theme) {
        const event = new CustomEvent('themechange', {
            detail: {
                theme: theme,
                effectiveTheme: this.getEffectiveTheme(),
                isDark: this.isDarkMode()
            }
        });
        document.dispatchEvent(event);
    }

    trackThemeUsage() {
        // Track theme usage for analytics
        const themeUsage = JSON.parse(localStorage.getItem('samah_theme_usage') || '{}');
        const effectiveTheme = this.getEffectiveTheme();
        
        themeUsage[effectiveTheme] = (themeUsage[effectiveTheme] || 0) + 1;
        localStorage.setItem('samah_theme_usage', JSON.stringify(themeUsage));
        
        // Track session theme
        sessionStorage.setItem('samah_session_theme', effectiveTheme);
    }

    // Public API methods
    setTheme(theme) {
        if (Object.values(this.themes).includes(theme)) {
            this.applyTheme(theme);
        } else {
            console.warn('Invalid theme:', theme);
        }
    }

    getThemePreference() {
        return {
            current: this.currentTheme,
            effective: this.getEffectiveTheme(),
            isDark: this.isDarkMode(),
            systemPrefersDark: this.systemPrefersDark.matches
        };
    }

    resetToSystemDefault() {
        this.applyTheme(this.themes.AUTO);
    }

    // Theme-aware image loading
    getThemedImageSrc(lightSrc, darkSrc) {
        return this.isDarkMode() ? darkSrc : lightSrc;
    }

    // Update themed images
    updateThemedImages() {
        document.querySelectorAll('img[data-light-src][data-dark-src]').forEach(img => {
            const lightSrc = img.dataset.lightSrc;
            const darkSrc = img.dataset.darkSrc;
            img.src = this.getThemedImageSrc(lightSrc, darkSrc);
        });
    }

    // Theme-aware CSS custom properties
    updateThemedProperties() {
        const root = document.documentElement;
        const isDark = this.isDarkMode();
        
        // Update CSS custom properties based on theme
        if (isDark) {
            root.style.setProperty('--current-bg', 'var(--samah-bg-dark)');
            root.style.setProperty('--current-text', 'var(--samah-text-light)');
            root.style.setProperty('--current-accent', 'var(--samah-gold)');
        } else {
            root.style.setProperty('--current-bg', 'var(--samah-white)');
            root.style.setProperty('--current-text', 'var(--samah-dark-gray)');
            root.style.setProperty('--current-accent', 'var(--samah-green)');
        }
    }

    // Get theme statistics
    getThemeStatistics() {
        return {
            usage: JSON.parse(localStorage.getItem('samah_theme_usage') || '{}'),
            history: JSON.parse(localStorage.getItem('samah_theme_history') || '[]'),
            currentSession: sessionStorage.getItem('samah_session_theme'),
            systemPreference: this.systemPrefersDark.matches ? 'dark' : 'light'
        };
    }
}

// Initialize dark mode manager
document.addEventListener('DOMContentLoaded', () => {
    window.samahDarkModeManager = new SamahDarkModeManager();
    
    // Listen for theme changes to update themed content
    document.addEventListener('themechange', (e) => {
        window.samahDarkModeManager.updateThemedImages();
        window.samahDarkModeManager.updateThemedProperties();
    });
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SamahDarkModeManager;
}
