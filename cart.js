let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cart-container");
const totalAmountEl = document.getElementById("total-amount");

// Render cart
function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h2>Your cart is empty.</h2>";
        totalAmountEl.textContent = "0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="product">

                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p class="price">₹${item.price}</p>
                </div>

                <div class="qty-box">
                    <span class="qty-btn" onclick="changeQty(${index}, -1)">−</span>
                    <span>${item.qty}</span>
                    <span class="qty-btn" onclick="changeQty(${index}, 1)">+</span>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalAmountEl.textContent = total;
}

renderCart();

// Change Qty
function changeQty(i, change) {
    cart[i].qty += change;

    if (cart[i].qty <= 0) {
        cart.splice(i, 1);
    }

    saveAndRender();
}

// Remove Item
function removeItem(i) {
    cart.splice(i, 1);
    saveAndRender();
}

// Save + Refresh
function saveAndRender() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}
