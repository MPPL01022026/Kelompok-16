document.addEventListener('DOMContentLoaded', () => {
    console.log("ShopeeFood Style Kedai Wulan Loaded!");

    const btnHome = document.getElementById('btn-home');
    const btnCustom = document.getElementById('btn-custom');
    const slideHome = document.getElementById('slide-home');
    const slideCustom = document.getElementById('slide-custom');
    const goToCustomBtn = document.getElementById('go-to-custom');

    const submitOrderBtn = document.getElementById('submit-order');
    const timeInput = document.getElementById('pickup-time');
    const receiptBox = document.getElementById('receipt-box');
    const receiptContent = document.getElementById('receipt-content');

    // 1. Logika Navigasi Tab / Slide
    function switchToHome() {
        btnHome.classList.add('active');
        btnCustom.classList.remove('active');
        slideHome.style.display = 'block';
        slideCustom.style.display = 'none';
    }

    function switchToCustom() {
        btnCustom.classList.add('active');
        btnHome.classList.remove('active');
        slideCustom.style.display = 'block';
        slideHome.style.display = 'none';
    }

    if (btnHome) btnHome.addEventListener('click', switchToHome);
    if (btnCustom) btnCustom.addEventListener('click', switchToCustom);
    if (goToCustomBtn) goToCustomBtn.addEventListener('click', switchToCustom);

    // 2. Logika Submit / Checkout Pesanan
    if (submitOrderBtn) {
        submitOrderBtn.addEventListener('click', () => {
            const selectedReady = document.querySelectorAll('input[name="ready-menu"]:checked');
            const selectedPO = document.querySelectorAll('input[name="po-flavor"]:checked');
            const pickupTime = timeInput ? timeInput.value : "10:00";
            const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

            if (selectedReady.length === 0 && selectedPO.length === 0) {
                alert("Mohon pilih minimal satu menu di halaman utama atau buat racikan PO Custom di slide sebelah ya! 😊");
                return;
            }

            let readyList = [];
            selectedReady.forEach(cb => readyList.push(cb.value));

            let poList = [];
            selectedPO.forEach(cb => poList.push(cb.value));

            receiptContent.innerHTML = `
                • <strong>Menu Pilihan (Ready / Katalog):</strong> ${readyList.length > 0 ? readyList.join(', ') : '-'}<br>
                • <strong>Racikan PO Box Custom:</strong> <span style="color:#d81b60;">${poList.length > 0 ? poList.join(', ') : '-'}</span><br>
                • ⏰ <strong>Jam Pick-up:</strong> ${pickupTime} WIB<br>
                • 💳 <strong>Pembayaran:</strong> ${paymentMethod}<br>
                • <strong>Status:</strong> <span style="color:green; font-weight:bold;">Pesanan Berhasil Masuk ke Kedai Wulan</span>
            `;

            receiptBox.style.display = 'block';
            receiptBox.scrollIntoView({ behavior: 'smooth' });
        });
    }
});