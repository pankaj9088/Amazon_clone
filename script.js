let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count
function updateCartCount() {
    let count = cart.reduce((t, i) => t + i.qty, 0);
    document.querySelector(".nav-cart").setAttribute("data-count", count);
}
updateCartCount();

/* --------------------
  SLIDE CART FUNCTIONS
--------------------- */

// Open Cart
document.querySelector(".nav-cart").addEventListener("click", () => {
    document.getElementById("side-cart").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
    renderSideCart();
});

// Close Cart
document.querySelector(".close-cart").addEventListener("click", closeCart);
document.getElementById("cart-overlay").addEventListener("click", closeCart);

function closeCart() {
    document.getElementById("side-cart").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}

/* --------------------
   RENDER SIDE CART
--------------------- */

function renderSideCart() {
    let container = document.getElementById("side-cart-items");
    let totalEl = document.getElementById("side-cart-total");

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div class="item-info">
                    <b>${item.name}</b><br>
                    ₹${item.price}
                    <div class="remove-btn" onclick="removeItem(${i})">Remove</div>
                </div>
                <div class="qty-box">
                    <div class="qty-btn" onclick="changeQty(${i}, -1)">-</div>
                    <div>${item.qty}</div>
                    <div class="qty-btn" onclick="changeQty(${i}, 1)">+</div>
                </div>
            </div>
        `;
    });

    totalEl.textContent = total;
}

// Change Quantity
function changeQty(i, val) {
    cart[i].qty += val;

    if (cart[i].qty <= 0) cart.splice(i, 1);

    save();
}

// Remove Item
function removeItem(i) {
    cart.splice(i, 1);
    save();
}

function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderSideCart();
}

/* --------------------
     ADD TO CART
--------------------- */
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        let name = btn.dataset.name;
        let price = Number(btn.dataset.price);
        let img = btn.dataset.img;

        let exists = cart.find(i => i.name === name);
        if (exists) exists.qty++;
        else cart.push({ name, price, img, qty: 1 });

        save();
        showAddedPopup();
        shakeCartIcon();
    });
});


function showAddedPopup() {
    let pop = document.getElementById("added-popup");
    pop.classList.add("show");

    setTimeout(() => {
        pop.classList.remove("show");
    }, 1500);
}

function shakeCartIcon() {
    const cart = document.querySelector(".nav-cart");
    cart.classList.add("cart-shake");
    setTimeout(() => {
        cart.classList.remove("cart-shake");
    }, 400);
}


// ------- SEARCH SUGGESTIONS -------
const suggestionsList = [
    "iPhone 15",
    "Shoes for Men",
    "Shoes for Women",
    "Smart Watches",
    "Bluetooth Earbuds",
    "Laptops",
    "Laptop Bags",
    "Gaming Mouse",
    "Headphones",
    "Kitchen Items",
    "Dress for Women",
    "T-shirts for Men",
    "Perfume",
    "Home Decor",
    "Pet Food"
];

const searchInput = document.querySelector(".search-input");
const suggestionsBox = document.getElementById("search-suggestions");

searchInput.addEventListener("input", function () {
    let value = this.value.toLowerCase();

    if (value === "") {
        suggestionsBox.style.display = "none";
        return;
    }

    let filtered = suggestionsList.filter(item =>
        item.toLowerCase().includes(value)
    );

    suggestionsBox.innerHTML = filtered
        .map(item => `<li>${item}</li>`)
        .join("");

    suggestionsBox.style.display = filtered.length ? "block" : "none";
});

// Click on a suggestion → fill input
suggestionsBox.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        searchInput.value = e.target.textContent;
        suggestionsBox.style.display = "none";
    }
});

