
import { initializeProductQuantity } from "./quantity.js";


// Load Product Modal
async function loadProductModal() {
    try {
        if (document.getElementById("productModal")) return;

        const response = await fetch("/src/components/productModal.html");

        if (!response.ok) {
            throw new Error("Product modal not found");
        }

        const modalHTML = await response.text();

        if (!document.getElementById("productModal")) {
            document.body.insertAdjacentHTML("beforeend", modalHTML);
        }

    } catch (error) {
        console.error("Modal loading error:", error);
    }
}


// Open Product Modal
function openProductModal(productCard) {

    const modal = document.getElementById("productModal");

    if (!modal) return;

    const image = productCard.querySelector("img");
    const name = productCard.querySelector("h3");

    const price =
        productCard.querySelector("[data-product-price]") ||
        productCard.querySelector("p.mt-3") ||
        productCard.querySelector(".mt-2");

    const oldPrice =
        productCard.querySelector("[data-product-old-price]") ||
        productCard.querySelector("p.mt-3 del");

    if (!image || !name || !price) {
        console.error("Product information missing:", productCard);
        return;
    }

    // Product Image
    const modalImage = document.getElementById("modalProductImage");

    if (modalImage) {
        modalImage.src = image.src;
        modalImage.alt = image.alt;
    }

    // Product Name
    const modalName = document.getElementById("modalProductName");

    if (modalName) {
        modalName.textContent = name.textContent.trim();
    }

    // Product Price
    const modalPrice = document.getElementById("modalProductPrice");

    if (modalPrice) {
        modalPrice.textContent = price.textContent.trim();
    }

    // Old Price
    const modalOldPrice = document.getElementById("modalProductOldPrice");

    if (modalOldPrice) {

        if (oldPrice) {
            modalOldPrice.textContent = oldPrice.textContent.trim();
            modalOldPrice.classList.remove("hidden");
        } else {
            modalOldPrice.textContent = "";
            modalOldPrice.classList.add("hidden");
        }

    }

    // Reset Modal Quantity
    const quantity = document.getElementById("productQuantity");

    if (quantity) {
        quantity.textContent = "02";
    }

    // Reset Color
    modal.querySelectorAll(".color-option").forEach(button => {
        button.classList.remove("ring-2", "ring-black");
    });

    // Reset Size
    modal.querySelectorAll(".size-option").forEach(button => {
        button.classList.remove("text-[#e94f70]", "font-bold");
    });

    // Show Modal
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.classList.add("overflow-hidden");
}


// Close Modal
function closeModal() {

    const modal = document.getElementById("productModal");

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");
}


// Initialize Product Modal
export async function initializeProductModal() {

    await loadProductModal();

    // Initialize Shared Quantity Function
    initializeProductQuantity();

    // Delegated Click Event
    document.addEventListener("click", function (e) {

        // Quick View - Grid and List
        const searchButton = e.target.closest(
            '[data-action="quick-view"], button[aria-label="Search product"]'
        );

        if (searchButton) {

            const productCard = searchButton.closest(".group");

            if (productCard) {
                openProductModal(productCard);
            }

        }

        // Close Button
        if (e.target.closest('[data-action="close-modal"]')) {
            closeModal();
        }

        // Click Outside
        const modal = document.getElementById("productModal");

        if (modal && e.target === modal) {
            closeModal();
        }

        // Color Selection
        const colorButton = e.target.closest(".color-option");

        if (colorButton && modal) {

            modal.querySelectorAll(".color-option").forEach(button => {
                button.classList.remove("ring-2", "ring-black");
            });

            colorButton.classList.add("ring-2", "ring-black");
        }

        // Size Selection
        const sizeButton = e.target.closest(".size-option");

        if (sizeButton && modal) {

            modal.querySelectorAll(".size-option").forEach(button => {
                button.classList.remove("text-[#e94f70]", "font-bold");
            });

            sizeButton.classList.add("text-[#e94f70]", "font-bold");
        }

        // Wishlist
        const wishlistButton = e.target.closest('[data-action="wishlist"]');

        if (wishlistButton) {
            wishlistButton.classList.toggle("text-[#e94f70]");
        }

    });

    // Escape Key
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {
            closeModal();
        }

    });

}
