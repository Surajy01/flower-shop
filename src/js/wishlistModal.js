import "../assets/css/style.css";
import { loadLayout } from "./layout.js";
import { initializeAddToCart } from "./addtocart.js";


// Load Navbar, Footer and Brand Section
await loadLayout();

// Initialize Add to Cart Modal
await initializeAddToCart();


// ============ LOAD WISHLIST SUCCESS MODAL ============

async function loadWishlistSuccessModal() {

    try {

        if (document.getElementById("wishlistSuccessModal")) return;

        const response = await fetch("/src/components/wishlistModal.html");

        if (!response.ok) {
            throw new Error("Wishlist component not found");
        }

        const modalHTML = await response.text();

        if (!document.getElementById("wishlistSuccessModal")) {
            document.body.insertAdjacentHTML("beforeend", modalHTML);
        }

    } catch (error) {

        console.error("Wishlist modal loading error:", error);

    }

}


// ============ OPEN WISHLIST SUCCESS MODAL ============

function openWishlistModal(productImage, productName) {

    const modal = document.getElementById("wishlistSuccessModal");

    if (!modal) {
        console.error("Wishlist success modal is not loaded.");
        return;
    }

    // Update product image
    const wishlistImage = document.getElementById("wishlistProductImage");

    if (wishlistImage && productImage) {
        wishlistImage.src = productImage;
    }

    // Update product name
    const wishlistName = document.getElementById("wishlistProductName");

    if (wishlistName && productName) {
        wishlistName.textContent = productName;
    }

    // Show modal
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.classList.add("overflow-hidden");

}


// ============ CLOSE WISHLIST SUCCESS MODAL ============

function closeWishlistModal() {

    const modal = document.getElementById("wishlistSuccessModal");

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");

}


// ============ INITIALIZE WISHLIST ============

export async function initializeWishlistModal() {

    await loadWishlistSuccessModal();

    document.addEventListener("click", function (e) {

        // ADD TO WISHLIST BUTTON
        const wishlistButton = e.target.closest(
            '[data-action="add-to-wishlist"]'
        );

        if (wishlistButton) {

            let productImage = "";
            let productName = "";

            // Find product card
            const productCard = wishlistButton.closest(".group");

            if (productCard) {

                const image = productCard.querySelector(".product-image");
                const name = productCard.querySelector("h3");

                productImage = image?.src || "";
                productName = name?.textContent.trim() || "";

            }

            if (!productImage || !productName) {
                console.error("Wishlist product image or name is missing.");
                return;
            }

            // Open Wishlist Modal
            openWishlistModal(productImage, productName);

        }


        // CLOSE BUTTON
        if (e.target.closest('[data-action="close-wishlist-modal"]')) {
            closeWishlistModal();
        }


        // CLICK OUTSIDE MODAL
        const wishlistModal = document.getElementById("wishlistSuccessModal");

        if (wishlistModal && e.target === wishlistModal) {
            closeWishlistModal();
        }

    });


    // CLOSE WITH ESCAPE KEY
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {
            closeWishlistModal();
        }

    });

}
