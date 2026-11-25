
let initialized = false;

export function initializeProductQuantity() {

    // Prevent duplicate event listeners
    if (initialized) return;

    initialized = true;

    document.addEventListener("click", (e) => {

        const increaseButton = e.target.closest(
            '[data-action="increase-quantity"], [data-action="increase"]'
        );

        const decreaseButton = e.target.closest(
            '[data-action="decrease-quantity"], [data-action="decrease"]'
        );

        if (!increaseButton && !decreaseButton) return;

        // Find quantity element
        const quantityElement =
            document.getElementById("productQuantity") ||
            document.getElementById("quantity");

        if (!quantityElement) return;

        let quantity = parseInt(quantityElement.textContent.trim(), 10) || 1;

        if (increaseButton) quantity++;

        if (decreaseButton && quantity > 1) quantity--;

        quantityElement.textContent = String(quantity).padStart(2, "0");
    });
}
