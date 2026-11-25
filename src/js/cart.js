import "../assets/css/style.css";
import { loadLayout } from "./layout.js";

// Load Navbar, Footer and Brand Section
await loadLayout();

// CART QUANTITY AND TOTALS
function initializeCartQuantity() {
    document.addEventListener("click", (e) => {
        const button = e.target.closest(
            '[data-action="increase-quantity"], [data-action="decrease-quantity"]'
        );

        if (!button) return;

        const cartItem = button.closest("[data-cart-item]");
        if (!cartItem) return;

        const quantityElement = cartItem.querySelector("[data-quantity-value]");
        if (!quantityElement) return;

        let quantity = parseInt(quantityElement.textContent.trim(), 10) || 1;

        if (button.dataset.action === "increase-quantity") {
            quantity++;
        }

        if (button.dataset.action === "decrease-quantity" && quantity > 1) {
            quantity--;
        }

        quantityElement.textContent = String(quantity).padStart(2, "0");

        updateProductTotal(cartItem, quantity);
        updateCartTotals();
    });
}

// UPDATE INDIVIDUAL PRODUCT TOTAL
function updateProductTotal(cartItem, quantity) {
    const priceElement = cartItem.querySelector("[data-unit-price]");
    const totalElement = cartItem.querySelector("[data-product-total]");

    if (!priceElement || !totalElement) return;

    const unitPrice = parseFloat(priceElement.dataset.unitPrice);

    if (isNaN(unitPrice)) return;

    const total = unitPrice * quantity;

    totalElement.textContent = `$${total.toFixed(2)}`;
}

// UPDATE CART SUBTOTAL AND ORDER TOTAL
function updateCartTotals() {
    const cartItems = document.querySelectorAll("[data-cart-item]");

    let subtotal = 0;

    cartItems.forEach((item) => {
        const totalElement = item.querySelector("[data-product-total]");

        if (!totalElement) return;

        const productTotal =
            parseFloat(totalElement.textContent.replace("$", "").trim()) || 0;

        subtotal += productTotal;
    });

    const subtotalElement = document.querySelector("[data-cart-subtotal]");

    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }

    const shippingElement = document.querySelector("[data-cart-shipping]");

    const shipping = shippingElement
        ? parseFloat(shippingElement.textContent.replace("$", "").trim()) || 0
        : 0;

    const vatElement = document.querySelector("[data-cart-vat]");

    const vat = vatElement
        ? parseFloat(vatElement.textContent.replace("$", "").trim()) || 0
        : 0;

    const orderTotalElement = document.querySelector("[data-cart-order-total]");

    if (orderTotalElement) {
        orderTotalElement.textContent = `$${(subtotal + shipping + vat).toFixed(2)}`;
    }
}

// Initialize Cart Quantity
initializeCartQuantity();

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 10;

        if (atBottom) {
            backToTop.classList.remove("hidden");
            backToTop.classList.add("flex");
        } else {
            backToTop.classList.add("hidden");
            backToTop.classList.remove("flex");
        }
    });
}
