document.addEventListener('DOMContentLoaded', function() {

    let cart = [];
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalDiv = document.getElementById('cart-total');
    const totalPriceSpan = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const cartCount = document.getElementById('cart-count');
    const checkoutFormDiv = document.getElementById('checkout-form');
    const payBtn = document.getElementById('pay-btn');

    const WA_NUMBER = "6287849297435"; // GANTI NO WA TOKO

    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const userId = document.getElementById('user-id').value;
            if (!userId) return alert("Masukkan ID dulu!");

            cart.push({
                userId,
                tokens: this.dataset.value,
                price: parseInt(this.dataset.price)
            });

            updateCartDisplay();
            this.innerText = "✔ Ditambahkan";
            setTimeout(() => this.innerText = "Beli", 1000);
        });
    });

    function updateCartDisplay() {
        cartCount.textContent = cart.length;

        if (cart.length === 0) {
            cartItemsDiv.innerHTML = "<p>Keranjang kosong</p>";
            totalPriceSpan.innerText = "Rp 0";
            cartTotalDiv.classList.add("hidden");
            checkoutBtn.classList.add("hidden");
            return;
        }

        let html = "", total = 0;
        cart.forEach((i, n) => {
            total += i.price;
            html += `
                <div class="cart-item">
                    <div>
                        <b>${i.tokens} Token</b><br>
                        ID: ${i.userId}<br>
                        Rp ${i.price.toLocaleString('id-ID')}
                    </div>
                    <button class="remove-btn" data-n="${n}">✖</button>
                </div>`;
        });

        cartItemsDiv.innerHTML = html;
        totalPriceSpan.innerText = "Rp " + total.toLocaleString('id-ID');
        cartTotalDiv.classList.remove("hidden");
        checkoutBtn.classList.remove("hidden");
    }

    cartItemsDiv.addEventListener("click", e => {
        if (e.target.classList.contains("remove-btn")) {
            cart.splice(e.target.dataset.n, 1);
            updateCartDisplay();
        }
    });

checkoutBtn.addEventListener("click", () => {
    checkoutFormDiv.classList.remove("hidden");
    checkoutFormDiv.scrollIntoView({ behavior: "smooth" });
    renderCheckout(); // ⬅️ PENTING
});


    payBtn.addEventListener("click", e => {
        e.preventDefault();
        const method = document.getElementById("payment-method").value;
        if (!method) return alert("Pilih metode pembayaran!");

        let total = 0;
        let msg = `*ORDER TOPUP HONOR OF KINGS*\n\n`;
        cart.forEach(i => {
            total += i.price;
            msg += `• ${i.tokens} Token\nID: ${i.userId}\nHarga: Rp ${i.price.toLocaleString('id-ID')}\n\n`;
        });

        msg += `TOTAL: Rp ${total.toLocaleString('id-ID')}\nMetode: ${method.toUpperCase()}\n\nSaya sudah transfer.`;

        window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");

        cart = [];
        updateCartDisplay();
    });

});

function renderCheckout() {
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total-price");

    let html = "";
    let total = 0;

    cart.forEach(i => {
        total += i.price;
        html += `
            <div class="checkout-item">
                <b>${i.tokens} Token</b><br>
                ID: ${i.userId}<br>
                Rp ${i.price.toLocaleString('id-ID')}
            </div>
            <hr>
        `;
    });

    checkoutItems.innerHTML = html;
    checkoutTotal.innerText = "Rp " + total.toLocaleString('id-ID');
}
