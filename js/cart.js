// JavaScript for Cart Page

document.addEventListener("DOMContentLoaded", () => {
    const quantityControls = document.querySelectorAll(".quantity-control");
    const removeButtons = document.querySelectorAll(".btn-remove");
    const subtotalSpan = document.querySelector(".cart-summary p span");
    const totalSpan = document.querySelector(".cart-summary h3 span");

    function updateCartSummary() {
        let subtotal = 0;
        document.querySelectorAll(".cart-item").forEach(item => {
            const priceText = item.querySelector(".item-details p span").textContent;
            const price = parseFloat(priceText.replace(" ر.س", ""));
            const quantity = parseInt(item.querySelector("input[type=\"number\"]").value);
            subtotal += price * quantity;
        });

        const shipping = 50; // Example shipping cost
        const total = subtotal + shipping;

        subtotalSpan.textContent = `${subtotal.toFixed(2)} ر.س`;
        totalSpan.textContent = `${total.toFixed(2)} ر.س`;
    }

    quantityControls.forEach(control => {
        const decreaseBtn = control.querySelector(".decrease");
        const increaseBtn = control.querySelector(".increase");
        const quantityInput = control.querySelector("input[type=\"number\"]");

        decreaseBtn.addEventListener("click", () => {
            let quantity = parseInt(quantityInput.value);
            if (quantity > 1) {
                quantity--;
                quantityInput.value = quantity;
                updateCartSummary();
            }
        });

        increaseBtn.addEventListener("click", () => {
            let quantity = parseInt(quantityInput.value);
            quantity++;
            quantityInput.value = quantity;
            updateCartSummary();
        });
    });

    removeButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            if (confirm("هل أنت متأكد أنك تريد إزالة هذا المنتج من السلة؟")) {
                event.target.closest(".cart-item").remove();
                updateCartSummary();
            }
        });
    });

    // Initial summary update
    updateCartSummary();
});


