// Enhanced Checkout functionality for Samah Platform
// Supports Tabby and Tamara payment methods

class SamahCheckout {
    constructor() {
        this.paymentMethod = 'creditCard';
        this.init();
    }

    init() {
        this.setupPaymentMethodHandling();
        this.setupFormValidation();
        this.setupTabbyIntegration();
        this.setupTamaraIntegration();
        this.setupOrderSummary();
    }

    setupPaymentMethodHandling() {
        const paymentMethodSelect = document.getElementById('paymentMethod');
        if (paymentMethodSelect) {
            paymentMethodSelect.addEventListener('change', (e) => {
                this.handlePaymentMethodChange(e.target.value);
            });
        }
    }

    handlePaymentMethodChange(method) {
        this.paymentMethod = method;
        this.hideAllPaymentDetails();
        
        switch(method) {
            case 'creditCard':
                this.showCreditCardDetails();
                break;
            case 'tabby':
                this.showTabbyDetails();
                break;
            case 'tamara':
                this.showTamaraDetails();
                break;
            case 'paypal':
                this.showPayPalDetails();
                break;
            case 'bankTransfer':
                this.showBankTransferDetails();
                break;
        }
    }

    hideAllPaymentDetails() {
        const detailSections = document.querySelectorAll('.payment-details');
        detailSections.forEach(section => {
            section.style.display = 'none';
        });
    }

    showCreditCardDetails() {
        const creditCardDetails = document.getElementById('creditCardDetails');
        if (creditCardDetails) {
            creditCardDetails.style.display = 'block';
        }
    }

    showTabbyDetails() {
        this.createTabbySection();
    }

    showTamaraDetails() {
        this.createTamaraSection();
    }

    showPayPalDetails() {
        this.createPayPalSection();
    }

    showBankTransferDetails() {
        this.createBankTransferSection();
    }

    createTabbySection() {
        const existingSection = document.getElementById('tabbyDetails');
        if (existingSection) {
            existingSection.style.display = 'block';
            return;
        }

        const tabbySection = document.createElement('div');
        tabbySection.id = 'tabbyDetails';
        tabbySection.className = 'payment-details tabby-section';
        tabbySection.innerHTML = `
            <div class="payment-provider-info">
                <div class="provider-logo">
                    <img src="https://tabby.ai/assets/images/tabby-logo.svg" alt="Tabby" style="height: 40px;">
                </div>
                <h3>تابي - اشتري الآن وادفع لاحقاً</h3>
                <p class="provider-description">
                    قسط مشترياتك على 4 دفعات بدون فوائد أو رسوم إضافية
                </p>
                <div class="payment-schedule">
                    <div class="schedule-item">
                        <span class="payment-number">1</span>
                        <span class="payment-info">اليوم: 197.50 ر.س</span>
                    </div>
                    <div class="schedule-item">
                        <span class="payment-number">2</span>
                        <span class="payment-info">بعد أسبوعين: 197.50 ر.س</span>
                    </div>
                    <div class="schedule-item">
                        <span class="payment-number">3</span>
                        <span class="payment-info">بعد شهر: 197.50 ر.س</span>
                    </div>
                    <div class="schedule-item">
                        <span class="payment-number">4</span>
                        <span class="payment-info">بعد 6 أسابيع: 197.50 ر.س</span>
                    </div>
                </div>
                <div class="tabby-benefits">
                    <ul>
                        <li><i class="fas fa-check"></i> بدون فوائد أو رسوم إضافية</li>
                        <li><i class="fas fa-check"></i> موافقة فورية</li>
                        <li><i class="fas fa-check"></i> آمن ومضمون</li>
                    </ul>
                </div>
            </div>
        `;

        const paymentMethodDiv = document.querySelector('.payment-method');
        paymentMethodDiv.appendChild(tabbySection);
    }

    createTamaraSection() {
        const existingSection = document.getElementById('tamaraDetails');
        if (existingSection) {
            existingSection.style.display = 'block';
            return;
        }

        const tamaraSection = document.createElement('div');
        tamaraSection.id = 'tamaraDetails';
        tamaraSection.className = 'payment-details tamara-section';
        tamaraSection.innerHTML = `
            <div class="payment-provider-info">
                <div class="provider-logo">
                    <img src="https://tamara.co/assets/images/tamara-logo.svg" alt="Tamara" style="height: 40px;">
                </div>
                <h3>تمارا - قسط مشترياتك</h3>
                <p class="provider-description">
                    اختر من خيارات التقسيط المرنة التي تناسب احتياجاتك
                </p>
                <div class="tamara-options">
                    <div class="option-card">
                        <input type="radio" id="tamara3" name="tamaraOption" value="3months" checked>
                        <label for="tamara3">
                            <h4>3 أقساط شهرية</h4>
                            <p>263.33 ر.س × 3 أشهر</p>
                            <span class="no-interest">بدون فوائد</span>
                        </label>
                    </div>
                    <div class="option-card">
                        <input type="radio" id="tamara6" name="tamaraOption" value="6months">
                        <label for="tamara6">
                            <h4>6 أقساط شهرية</h4>
                            <p>131.67 ر.س × 6 أشهر</p>
                            <span class="low-interest">فوائد منخفضة</span>
                        </label>
                    </div>
                </div>
                <div class="tamara-benefits">
                    <ul>
                        <li><i class="fas fa-check"></i> موافقة فورية</li>
                        <li><i class="fas fa-check"></i> مرونة في السداد</li>
                        <li><i class="fas fa-check"></i> حماية المشتري</li>
                    </ul>
                </div>
            </div>
        `;

        const paymentMethodDiv = document.querySelector('.payment-method');
        paymentMethodDiv.appendChild(tamaraSection);
    }

    createPayPalSection() {
        const existingSection = document.getElementById('paypalDetails');
        if (existingSection) {
            existingSection.style.display = 'block';
            return;
        }

        const paypalSection = document.createElement('div');
        paypalSection.id = 'paypalDetails';
        paypalSection.className = 'payment-details paypal-section';
        paypalSection.innerHTML = `
            <div class="payment-provider-info">
                <div class="provider-logo">
                    <i class="fab fa-paypal" style="font-size: 40px; color: #0070ba;"></i>
                </div>
                <h3>PayPal</h3>
                <p class="provider-description">
                    ادفع بأمان باستخدام حساب PayPal الخاص بك
                </p>
                <button type="button" class="btn btn-paypal">
                    <i class="fab fa-paypal"></i>
                    تسجيل الدخول إلى PayPal
                </button>
            </div>
        `;

        const paymentMethodDiv = document.querySelector('.payment-method');
        paymentMethodDiv.appendChild(paypalSection);
    }

    createBankTransferSection() {
        const existingSection = document.getElementById('bankTransferDetails');
        if (existingSection) {
            existingSection.style.display = 'block';
            return;
        }

        const bankTransferSection = document.createElement('div');
        bankTransferSection.id = 'bankTransferDetails';
        bankTransferSection.className = 'payment-details bank-transfer-section';
        bankTransferSection.innerHTML = `
            <div class="payment-provider-info">
                <h3>التحويل البنكي</h3>
                <p class="provider-description">
                    قم بالتحويل إلى الحساب البنكي التالي:
                </p>
                <div class="bank-details">
                    <div class="bank-info">
                        <strong>اسم البنك:</strong> البنك الأهلي السعودي
                    </div>
                    <div class="bank-info">
                        <strong>رقم الحساب:</strong> SA1234567890123456789
                    </div>
                    <div class="bank-info">
                        <strong>اسم المستفيد:</strong> منصة سمح للتجارة الإلكترونية
                    </div>
                    <div class="bank-info">
                        <strong>المبلغ:</strong> 789.99 ر.س
                    </div>
                </div>
                <div class="transfer-note">
                    <p><strong>ملاحظة:</strong> يرجى إرفاق رقم الطلب في تفاصيل التحويل</p>
                </div>
            </div>
        `;

        const paymentMethodDiv = document.querySelector('.payment-method');
        paymentMethodDiv.appendChild(bankTransferSection);
    }

    setupFormValidation() {
        const form = document.querySelector('.payment-method form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processPayment();
            });
        }
    }

    setupTabbyIntegration() {
        // Tabby SDK integration would go here
        // This is a placeholder for actual Tabby integration
    }

    setupTamaraIntegration() {
        // Tamara SDK integration would go here
        // This is a placeholder for actual Tamara integration
    }

    setupOrderSummary() {
        this.updateOrderSummary();
    }

    updateOrderSummary() {
        // Update order summary based on selected payment method
        const summaryRows = document.querySelectorAll('.summary-row');
        // Add any payment method specific fees or discounts
    }

    processPayment() {
        switch(this.paymentMethod) {
            case 'creditCard':
                this.processCreditCardPayment();
                break;
            case 'tabby':
                this.processTabbyPayment();
                break;
            case 'tamara':
                this.processTamaraPayment();
                break;
            case 'paypal':
                this.processPayPalPayment();
                break;
            case 'bankTransfer':
                this.processBankTransferPayment();
                break;
        }
    }

    processCreditCardPayment() {
        // Credit card processing logic
        this.showSuccessMessage('تم معالجة الدفع بنجاح!');
    }

    processTabbyPayment() {
        // Tabby payment processing
        this.showSuccessMessage('تم إعداد خطة الدفع مع تابي بنجاح!');
    }

    processTamaraPayment() {
        // Tamara payment processing
        this.showSuccessMessage('تم إعداد خطة التقسيط مع تمارا بنجاح!');
    }

    processPayPalPayment() {
        // PayPal payment processing
        this.showSuccessMessage('تم الدفع عبر PayPal بنجاح!');
    }

    processBankTransferPayment() {
        // Bank transfer processing
        this.showSuccessMessage('تم تسجيل طلب التحويل البنكي بنجاح!');
    }

    showSuccessMessage(message) {
        // Create and show success message
        const successDiv = document.createElement('div');
        successDiv.className = 'payment-success';
        successDiv.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <h3>${message}</h3>
                <p>سيتم إرسال تفاصيل الطلب إلى بريدك الإلكتروني</p>
                <button onclick="window.location.href='index.html'" class="btn btn-primary">
                    العودة للرئيسية
                </button>
            </div>
        `;
        
        document.body.appendChild(successDiv);
        
        // Auto redirect after 5 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 5000);
    }
}

// Initialize checkout when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SamahCheckout();
});
