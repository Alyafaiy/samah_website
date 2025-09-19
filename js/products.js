// JavaScript for Products Page

document.addEventListener('DOMContentLoaded', () => {
    initializeProductsPage();
});

function initializeProductsPage() {
    initializeFilters();
    initializeProductCards();
    initializeSearch();
    initializePagination();
    initializeViewToggle();
}

// Filter functionality
function initializeFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const sortOrder = document.getElementById('sortOrder');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            priceValue.textContent = `${e.target.value} ر.س`;
            applyFilters();
        });
    }

    if (sortOrder) {
        sortOrder.addEventListener('change', applyFilters);
    }
}

// Search functionality
function initializeSearch() {
    const productSearch = document.getElementById('productSearch');
    const searchBtn = document.querySelector('.search-group button');

    if (productSearch) {
        let searchTimeout;
        productSearch.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                applyFilters();
            }, 300);
        });

        productSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyFilters();
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            applyFilters();
        });
    }
}

// Product cards interaction
function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });

        // Add click to view details
        const detailsBtn = card.querySelector('.btn');
        if (detailsBtn) {
            detailsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const productName = card.querySelector('h3').textContent;
                showToast(`عرض تفاصيل: ${productName}`, 'info');
                
                // Simulate navigation delay
                setTimeout(() => {
                    window.location.href = detailsBtn.getAttribute('href');
                }, 500);
            });
        }

        // Add quick actions
        addQuickActions(card);
    });
}

// Add quick action buttons to product cards
function addQuickActions(card) {
    const quickActions = document.createElement('div');
    quickActions.className = 'quick-actions';
    quickActions.innerHTML = `
        <button class="quick-btn favorite-btn" title="إضافة للمفضلة">
            <i class="fas fa-heart"></i>
        </button>
        <button class="quick-btn compare-btn" title="إضافة للمقارنة">
            <i class="fas fa-balance-scale"></i>
        </button>
        <button class="quick-btn share-btn" title="مشاركة">
            <i class="fas fa-share-alt"></i>
        </button>
    `;

    card.appendChild(quickActions);

    // Add event listeners for quick actions
    const favoriteBtn = quickActions.querySelector('.favorite-btn');
    const compareBtn = quickActions.querySelector('.compare-btn');
    const shareBtn = quickActions.querySelector('.share-btn');

    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(card, favoriteBtn);
    });

    compareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCompare(card);
    });

    shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        shareProduct(card);
    });
}

// Apply filters and sorting
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const sortOrder = document.getElementById('sortOrder');
    const productSearch = document.getElementById('productSearch');
    const productCards = document.querySelectorAll('.product-card');

    const filters = {
        category: categoryFilter ? categoryFilter.value : 'all',
        maxPrice: priceRange ? parseInt(priceRange.value) : 1000,
        sort: sortOrder ? sortOrder.value : 'default',
        search: productSearch ? productSearch.value.toLowerCase() : ''
    };

    let visibleCards = [];

    productCards.forEach(card => {
        let isVisible = true;

        // Category filter
        if (filters.category !== 'all') {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory !== filters.category) {
                isVisible = false;
            }
        }

        // Price filter
        const priceElement = card.querySelector('.price');
        if (priceElement) {
            const price = parseFloat(priceElement.textContent.replace(/[^\d.]/g, ''));
            if (price > filters.maxPrice) {
                isVisible = false;
            }
        }

        // Search filter
        if (filters.search) {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            const supplier = card.querySelector('.supplier').textContent.toLowerCase();
            if (!productName.includes(filters.search) && !supplier.includes(filters.search)) {
                isVisible = false;
            }
        }

        // Show/hide card with animation
        if (isVisible) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
            visibleCards.push(card);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });

    // Apply sorting
    if (filters.sort !== 'default') {
        sortProducts(visibleCards, filters.sort);
    }

    // Update results count
    updateResultsCount(visibleCards.length);
}

// Sort products
function sortProducts(cards, sortType) {
    const container = document.querySelector('.product-grid');
    if (!container) return;

    const sortedCards = [...cards].sort((a, b) => {
        switch (sortType) {
            case 'price-asc':
                return getPrice(a) - getPrice(b);
            case 'price-desc':
                return getPrice(b) - getPrice(a);
            case 'name-asc':
                return getName(a).localeCompare(getName(b));
            default:
                return 0;
        }
    });

    // Reorder DOM elements
    sortedCards.forEach(card => {
        container.appendChild(card);
    });
}

// Helper functions
function getPrice(card) {
    const priceElement = card.querySelector('.price');
    return priceElement ? parseFloat(priceElement.textContent.replace(/[^\d.]/g, '')) : 0;
}

function getName(card) {
    const nameElement = card.querySelector('h3');
    return nameElement ? nameElement.textContent : '';
}

// Update results count
function updateResultsCount(count) {
    let resultsElement = document.querySelector('.results-count');
    if (!resultsElement) {
        resultsElement = document.createElement('div');
        resultsElement.className = 'results-count';
        const filtersSection = document.querySelector('.filters-sort-section');
        if (filtersSection) {
            filtersSection.appendChild(resultsElement);
        }
    }
    resultsElement.textContent = `عدد النتائج: ${count}`;
}

// Favorite functionality
function toggleFavorite(card, btn) {
    const productName = card.querySelector('h3').textContent;
    const isFavorited = btn.classList.contains('favorited');
    
    if (isFavorited) {
        btn.classList.remove('favorited');
        btn.innerHTML = '<i class="far fa-heart"></i>';
        showToast(`تم إزالة ${productName} من المفضلة`, 'info');
    } else {
        btn.classList.add('favorited');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast(`تم إضافة ${productName} للمفضلة`, 'success');
    }
}

// Compare functionality
function addToCompare(card) {
    const productName = card.querySelector('h3').textContent;
    showToast(`تم إضافة ${productName} للمقارنة`, 'success');
    
    // Update compare counter
    updateCompareCounter();
}

function updateCompareCounter() {
    let compareCounter = document.querySelector('.compare-counter');
    if (!compareCounter) {
        compareCounter = document.createElement('div');
        compareCounter.className = 'compare-counter';
        document.body.appendChild(compareCounter);
    }
    
    const currentCount = parseInt(compareCounter.textContent) || 0;
    compareCounter.textContent = currentCount + 1;
    
    if (currentCount + 1 > 0) {
        compareCounter.style.display = 'block';
    }
}

// Share functionality
function shareProduct(card) {
    const productName = card.querySelector('h3').textContent;
    
    if (navigator.share) {
        navigator.share({
            title: productName,
            text: `تحقق من هذا المنتج: ${productName}`,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showToast('تم نسخ الرابط للحافظة', 'success');
        });
    }
}

// View toggle (grid/list)
function initializeViewToggle() {
    const gridViewBtn = document.querySelector('.grid-view-btn');
    const listViewBtn = document.querySelector('.list-view-btn');
    const productGrid = document.querySelector('.product-grid');

    if (gridViewBtn && listViewBtn && productGrid) {
        gridViewBtn.addEventListener('click', () => {
            productGrid.classList.remove('list-view');
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
        });

        listViewBtn.addEventListener('click', () => {
            productGrid.classList.add('list-view');
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
        });
    }
}

// Pagination
function initializePagination() {
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const page = btn.getAttribute('data-page');
            loadPage(page);
        });
    });
}

function loadPage(page) {
    showLoading(document.querySelector('.product-grid'));
    
    // Simulate loading
    setTimeout(() => {
        hideLoading(document.querySelector('.product-grid'));
        showToast(`تم تحميل الصفحة ${page}`, 'info');
        
        // Update pagination active state
        document.querySelectorAll('.pagination-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
    }, 1000);
}

// Utility functions from main script
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

function showLoading(element) {
    if (element) {
        element.classList.add('loading');
    }
}

function hideLoading(element) {
    if (element) {
        element.classList.remove('loading');
    }
}
