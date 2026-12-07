/* JUXAR WEBSITE — JAVASCRIPT */

/* Mobile navigation menu */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function() {
        mainNav.classList.toggle("show-menu");
    });
}

/* Simple front-end demonstration cart */
let cartItems = [];
const addButtons = document.querySelectorAll(".add-button");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartMessage = document.getElementById("cart-message");

function updateCart() {
    if (cartCount) {
        cartCount.textContent = cartItems.length;
    }
    if (cartTotal) {
        cartTotal.textContent = cartItems.length;
    }
    if (cartMessage) {
        if (cartItems.length === 0) {
            cartMessage.textContent = "Your demo cart is empty. Add a product to try this feature.";
        } else {
            cartMessage.textContent = "Added to demo cart: " + cartItems.join(", ");
        }
    }
}

for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function() {
        const productName = addButtons[i].getAttribute("data-name");
        cartItems.push(productName);
        updateCart();
        addButtons[i].textContent = "ADDED TO DEMO CART";
    });
}

/* Product category filter */
const filterButtons = document.querySelectorAll(".filter-button");
const productItems = document.querySelectorAll(".product-item");

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function() {
        const selectedCategory = filterButtons[i].getAttribute("data-filter");
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active-filter");
        }
        filterButtons[i].classList.add("active-filter");
        for (let k = 0; k < productItems.length; k++) {
            const productCategory = productItems[k].getAttribute("data-category");
            if (selectedCategory === "all" || selectedCategory === productCategory) {
                productItems[k].classList.remove("hidden");
            } else {
                productItems[k].classList.add("hidden");
            }
        }
    });
}
