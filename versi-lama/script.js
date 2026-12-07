document.addEventListener('DOMContentLoaded', () => {
    console.log("ShopeeFood Style Kedai Wulan Loaded!");

    const btnHome = document.getElementById('btn-home');
    const btnCustom = document.getElementById('btn-custom');
    const slideHome = document.getElementById('slide-home');
    const slideCustom = document.getElementById('slide-custom');
    const goToCustomBtn = document.getElementById('go-to-custom');

    const addCartButtons = document.querySelectorAll('.btn-add-cart');
    const cartItemsList = document.getElementById('cart-items-list');

    const customBoxQtyInput = document.getElementById('custom-box-qty');
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const qrisBox = document.getElementById('qris-box');
    const paymentProofInput = document.getElementById('payment-proof');

    const submitOrderBtn = document.getElementById('submit-order');
    const timeInput = document.getElementById('pickup-time');
    const receiptBox = document.getElementById('receipt-box');
    const receiptContent = document.getElementById('receipt-content');

    const mapsLink = "https://maps.app.goo.gl/njjZ39BWDEbgQ4Te6";
    let cart = [];

    // 1. Logika Navigasi Tab / Slide
    function switchToHome() {
        if (btnHome) btnHome.classList.add('active');
        if (btnCustom) btnCustom.classList.remove('active');
        if (slideHome) slideHome.style.display = 'block';
        if (slideCustom) slideCustom.style.display = 'none';
    }

    function switchToCustom() {
        if (btnCustom) btnCustom.classList.add('active');
        if (btnHome) btnHome.classList.remove('active');
        if (slideCustom) slideCustom.style.display = 'block';
        if (slideHome) slideHome.style.display = 'none';
    }

    if (btnHome) btnHome.addEventListener('click', switchToHome);
    if (btnCustom) btnCustom.addEventListener('click', switchToCustom);
    if (goToCustomBtn) goToCustomBtn.addEventListener('click', switchToCustom);

    // 2. Logika Keranjang & Jumlah Menu Ready / Katalog
    function renderCart() {
        if (!cartItemsList) return;
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li>Belum ada item dimasukkan ke keranjang.</li>';
            return;
        }
        cartItemsList.innerHTML = cart
            .map((item, idx) => `<li><strong>${item.name}</strong> &times; ${item.qty} <button type="button" data-remove="${idx}" style="margin-left:6px; cursor:pointer;">Hapus</button></li>`)
            .join('');
    }

    if (cartItemsList) {
        cartItemsList.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('button[data-remove]');
            if (!removeBtn) return;
            const index = Number(removeBtn.getAttribute('data-remove'));
            cart.splice(index, 1);
            renderCart();
        });
    }

    addCartButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            const container = btn.closest('.food-details') || btn.closest('.catalog-item-row') || document;
            const qtyInput = container.querySelector('.menu-qty');
            const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1', 10) || 1);

            const checkbox = container.querySelector('input[name="ready-menu"]');
            if (checkbox) checkbox.checked = true;

            const existing = cart.find((c) => c.name === itemName);
            if (existing) {
                existing.qty += qty;
            } else {
                cart.push({ name: itemName, qty });
            }
            renderCart();
        });
    });

    // 3. Logika Tampilan Kotak QRIS Saat Pembayaran Dipilih
    function updatePaymentUI() {
        const checkedPay = document.querySelector('input[name="payment"]:checked');
        const method = checkedPay ? checkedPay.value : '';
        if (qrisBox) {
            qrisBox.style.borderStyle = method === 'QRIS' ? 'solid' : 'dashed';
            qrisBox.style.background = method === 'QRIS' ? '#fff5f8' : '#ffffff';
        }
    }

    paymentRadios.forEach((radio) => {
        radio.addEventListener('change', updatePaymentUI);
    });
    updatePaymentUI();

    // 4. Logika Submit / Checkout Pesanan
    if (submitOrderBtn) {
        submitOrderBtn.addEventListener('click', () => {
            const selectedReady = document.querySelectorAll('input[name="ready-menu"]:checked');
            const selectedPO = document.querySelectorAll('input[name="po-flavor"]:checked');

            if (selectedReady.length === 0 && cart.length === 0 && selectedPO.length === 0) {
                alert("Mohon pilih minimal satu menu di halaman utama, masukkan ke keranjang, atau buat racikan PO Custom di slide sebelah ya! 😊");
                return;
            }

            const pickupTime = timeInput ? timeInput.value : "10:00";
            const checkedPay = document.querySelector('input[name="payment"]:checked');
            const paymentMethod = checkedPay ? checkedPay.value : "Transfer Online (DP 50%)";

            let readySummary = [];
            if (cart.length > 0) {
                cart.forEach((item) => {
                    readySummary.push(`${item.name} (${item.qty}x)`);
                });
            } else {
                selectedReady.forEach((cb) => {
                    const row = cb.closest('.food-details') || cb.closest('.catalog-item-row') || document;
                    const qtyInput = row.querySelector('.menu-qty');
                    const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1', 10) || 1);
                    readySummary.push(`${cb.value} (${qty}x)`);
                });
            }

            let poSummary = "-";
            if (selectedPO.length > 0) {
                const boxQty = Math.max(1, parseInt(customBoxQtyInput ? customBoxQtyInput.value : '1', 10) || 1);
                let poFlavors = [];
                selectedPO.forEach((cb) => poFlavors.push(cb.value));
                poSummary = `Wajib PO • ${boxQty} Box — ${poFlavors.join(', ')}`;
            }

            const proofFile = paymentProofInput && paymentProofInput.files && paymentProofInput.files[0]
                ? paymentProofInput.files[0].name
                : "Belum diunggah";

            if (receiptContent && receiptBox) {
                receiptContent.innerHTML = `
- <strong>Menu Pilihan (Ready / Katalog):</strong> ${readySummary.length > 0 ? readySummary.join(', ') : '-'}<br>
- <strong>Racikan PO Box Custom:</strong> <span style="color:#d81b60;">${poSummary}</span><br>
- 📍 <strong>Pengambilan:</strong> Ambil Sendiri (Self-Pickup Only — Tanpa Pengantaran)<br>
- 🗺️ <strong>Lokasi Kedai:</strong> <a href="${mapsLink}" target="_blank" rel="noopener noreferrer">Buka Google Maps</a><br>
- ⏰ <strong>Jam Pick-up:</strong> ${pickupTime} WIB<br>
- 💳 <strong>Pembayaran:</strong> ${paymentMethod}<br>
- 🧾 <strong>Bukti Pembayaran:</strong> ${proofFile}<br>
- <strong>Status:</strong> <span style="color:green; font-weight:bold;">Pesanan Berhasil Masuk ke Kedai Wulan</span>
                `;

                receiptBox.style.display = 'block';
                receiptBox.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});