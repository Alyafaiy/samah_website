// JavaScript for Product Details Page

document.addEventListener('DOMContentLoaded', () => {
    const mainProductImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail-gallery .thumbnail');
    const quantityInput = document.getElementById('quantity');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const addToWishlistBtn = document.querySelector('.add-to-wishlist-btn');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add active class to the clicked thumbnail
            thumbnail.classList.add('active');
            // Change main image source
            mainProductImage.src = thumbnail.src;
        });
    });

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const productName = document.querySelector('.product-info h1').textContent;
            const quantity = quantityInput.value;
            alert(`تم إضافة ${quantity} من ${productName} إلى سلة التسوق!`);
            // In a real application, this would add the item to a cart state/API
        });
    }

    if (addToWishlistBtn) {
        addToWishlistBtn.addEventListener('click', () => {
            const productName = document.querySelector('.product-info h1').textContent;
            alert(`تم إضافة ${productName} إلى قائمة الرغبات!`);
            // In a real application, this would add the item to a wishlist state/API
        });
    }
});


