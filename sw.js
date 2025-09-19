// Service Worker for Samah B2B Platform
// Provides offline functionality and caching

const CACHE_NAME = 'samah-b2b-v1.0.0';
const STATIC_CACHE = 'samah-static-v1.0.0';
const DYNAMIC_CACHE = 'samah-dynamic-v1.0.0';

// Resources to cache immediately
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/products.html',
    '/product_details.html',
    '/cart.html',
    '/checkout.html',
    '/login.html',
    '/register.html',
    '/css/style.css',
    '/css/products.css',
    '/css/product_details.css',
    '/css/cart.css',
    '/css/checkout.css',
    '/css/auth.css',
    '/js/script.js',
    '/js/products.js',
    '/js/product_details.js',
    '/js/cart.js',
    '/js/performance.js',
    '/images/samah_logo.png',
    '/images/hero-bg.jpg'
];

// Install event - cache static assets
self.addEventListener('install', event => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(cache => {
                console.log('Service Worker: Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('Service Worker: Static assets cached');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('Service Worker: Error caching static assets', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('Service Worker: Deleting old cache', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker: Activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }

    // Skip external requests
    if (url.origin !== location.origin) {
        return;
    }

    event.respondWith(
        caches.match(request)
            .then(cachedResponse => {
                if (cachedResponse) {
                    console.log('Service Worker: Serving from cache', request.url);
                    return cachedResponse;
                }

                // If not in cache, fetch from network
                return fetch(request)
                    .then(networkResponse => {
                        // Check if we received a valid response
                        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
                            return networkResponse;
                        }

                        // Clone the response
                        const responseToCache = networkResponse.clone();

                        // Determine which cache to use
                        const cacheToUse = isStaticAsset(request.url) ? STATIC_CACHE : DYNAMIC_CACHE;

                        // Add to cache
                        caches.open(cacheToUse)
                            .then(cache => {
                                console.log('Service Worker: Caching new resource', request.url);
                                cache.put(request, responseToCache);
                            });

                        return networkResponse;
                    })
                    .catch(error => {
                        console.log('Service Worker: Fetch failed, serving offline page', error);
                        
                        // Return offline page for HTML requests
                        if (request.headers.get('accept').includes('text/html')) {
                            return caches.match('/offline.html') || createOfflinePage();
                        }
                        
                        // Return placeholder for images
                        if (request.headers.get('accept').includes('image')) {
                            return caches.match('/images/offline-placeholder.png') || createOfflineImage();
                        }
                        
                        throw error;
                    });
            })
    );
});

// Helper function to determine if asset is static
function isStaticAsset(url) {
    return STATIC_ASSETS.some(asset => url.includes(asset)) ||
           url.includes('.css') ||
           url.includes('.js') ||
           url.includes('.png') ||
           url.includes('.jpg') ||
           url.includes('.jpeg') ||
           url.includes('.svg') ||
           url.includes('.woff') ||
           url.includes('.woff2');
}

// Create offline page response
function createOfflinePage() {
    const offlineHTML = `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>غير متصل - منصة سمح</title>
            <style>
                body {
                    font-family: 'Tajawal', sans-serif;
                    text-align: center;
                    padding: 50px;
                    background: linear-gradient(135deg, #f8f8f8 0%, #e8e8e8 100%);
                    color: #4a4a4a;
                    direction: rtl;
                }
                .offline-container {
                    max-width: 500px;
                    margin: 0 auto;
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                }
                .offline-icon {
                    font-size: 4rem;
                    color: #01652f;
                    margin-bottom: 20px;
                }
                h1 {
                    color: #01652f;
                    margin-bottom: 20px;
                }
                p {
                    margin-bottom: 30px;
                    line-height: 1.6;
                }
                .retry-btn {
                    background: #01652f;
                    color: white;
                    padding: 12px 30px;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 16px;
                }
                .retry-btn:hover {
                    background: #024a23;
                }
            </style>
        </head>
        <body>
            <div class="offline-container">
                <div class="offline-icon">📱</div>
                <h1>غير متصل بالإنترنت</h1>
                <p>يبدو أنك غير متصل بالإنترنت حالياً. يرجى التحقق من اتصالك والمحاولة مرة أخرى.</p>
                <button class="retry-btn" onclick="window.location.reload()">إعادة المحاولة</button>
            </div>
        </body>
        </html>
    `;
    
    return new Response(offlineHTML, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
}

// Create offline image placeholder
function createOfflineImage() {
    // Simple SVG placeholder
    const offlineSVG = `
        <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#f0f0f0"/>
            <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#999">
                صورة غير متاحة
            </text>
        </svg>
    `;
    
    return new Response(offlineSVG, {
        headers: { 'Content-Type': 'image/svg+xml' }
    });
}

// Background sync for form submissions
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        console.log('Service Worker: Background sync triggered');
        event.waitUntil(doBackgroundSync());
    }
});

// Handle background sync
function doBackgroundSync() {
    return new Promise((resolve, reject) => {
        // Get pending requests from IndexedDB or localStorage
        // and try to send them when online
        console.log('Service Worker: Performing background sync');
        resolve();
    });
}

// Push notification handling
self.addEventListener('push', event => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/images/samah_logo.png',
            badge: '/images/samah_logo.png',
            vibrate: [100, 50, 100],
            data: {
                dateOfArrival: Date.now(),
                primaryKey: data.primaryKey
            },
            actions: [
                {
                    action: 'explore',
                    title: 'عرض التفاصيل',
                    icon: '/images/checkmark.png'
                },
                {
                    action: 'close',
                    title: 'إغلاق',
                    icon: '/images/xmark.png'
                }
            ]
        };

        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// Notification click handling
self.addEventListener('notificationclick', event => {
    event.notification.close();

    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/products.html')
        );
    }
});

// Message handling from main thread
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

console.log('Service Worker: Script loaded');
