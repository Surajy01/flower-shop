// =========== LOAD ADD TO CART SUCCESS MODAL ===========

async function loadCartSuccessModal() {

    try {

        if (document.getElementById("cartSuccessModal")) return;

        const response = await fetch("/src/components/addtocart.html");

        if (!response.ok) {
            throw new Error("Add to Cart component not found");
        }

        const modalHTML = await response.text();

        if (!document.getElementById("cartSuccessModal")) {
            document.body.insertAdjacentHTML("beforeend", modalHTML);
        }

    } catch (error) {

        console.error("Cart modal loading error:", error);

    }

}


// =========== OPEN ADD TO CART SUCCESS MODAL ===========

function openCartSuccessModal(productImage, productName) {

    const modal = document.getElementById("cartSuccessModal");

    if (!modal) {
        console.error("Cart success modal is not loaded.");
        return;
    }

    // Update product image
    const successImage = document.getElementById("successProductImage");

    if (successImage && productImage) {
        successImage.src = productImage;
    }

    // Update product name
    const successName = document.getElementById("successProductName");

    if (successName && productName) {
        successName.textContent = productName;
    }

    // Show modal
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.classList.add("overflow-hidden");

}


// =========== CLOSE ADD TO CART SUCCESS MODAL ===========

function closeCartSuccessModal() {

    const modal = document.getElementById("cartSuccessModal");

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");

}


// =========== INITIALIZE ADD TO CART ===========

export async function initializeAddToCart() {

    await loadCartSuccessModal();

    document.addEventListener("click", function (e) {

        // ADD TO CART BUTTON
        const addCartButton = e.target.closest('[data-action="add-cart"]');

        if (addCartButton) {

            let productImage = "";
            let productName = "";

            // Case 1: Add to Cart clicked inside Product Quick View modal
            const quickViewModal = addCartButton.closest("#productModal");

            if (quickViewModal) {

                productImage =
                    document.getElementById("modalProductImage")?.src || "";

                productName =
                    document.getElementById("modalProductName")?.textContent.trim() || "";

            } else {

                // Case 2: Add to Cart clicked directly on a product card
                const productCard = addCartButton.closest(".group");

                if (productCard) {

                    const image = productCard.querySelector("img");
                    const name = productCard.querySelector("h3");

                    productImage = image?.src || "";
                    productName = name?.textContent.trim() || "";

                }

            }

            if (!productImage || !productName) {
                console.error("Product image or name is missing.");
                return;
            }

            // Open success modal
            openCartSuccessModal(productImage, productName);

        }


        // CLOSE BUTTON
        if (e.target.closest('[data-action="close-success-modal"]')) {
            closeCartSuccessModal();
        }


        // CLICK OUTSIDE MODAL
        const successModal = document.getElementById("cartSuccessModal");

        if (successModal && e.target === successModal) {
            closeCartSuccessModal();
        }

    });


    // CLOSE WITH ESCAPE KEY
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {
            closeCartSuccessModal();
        }

    });

}
