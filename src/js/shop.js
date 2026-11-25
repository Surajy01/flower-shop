import "../assets/css/style.css";
import { loadLayout } from "./layout.js";
import { initializeProductModal } from "./productModel.js";
import { initializeAddToCart } from "./addtocart.js";
import { initializeWishlistModal } from "./wishlistModal.js";


// Load Navbar, Footer and Brand Section
await loadLayout();

// Initialize Product Modal
await initializeProductModal();

// Initialize Add to Cart Modal
await initializeAddToCart();

// Initialize Wishlist Modal
await initializeWishlistModal();



// ======= Product Grid and List View =======


const productGrid = document.getElementById("productGrid");
const gridBtn = document.getElementById("gridBtn");
const listBtn = document.getElementById("listBtn");

if (productGrid && gridBtn && listBtn) {

    const productCards = [...productGrid.querySelectorAll("article")];

    // Prepare all product cards
    productCards.forEach((card) => {

        const imageWrapper = card.children[0];
        const title = card.querySelector("h3");
        const price = title?.nextElementSibling;

        if (!imageWrapper || !title || !price) return;

        // Create product information wrapper
        const infoWrapper = document.createElement("div");
        infoWrapper.className = "product-info min-w-0";

        card.insertBefore(infoWrapper, title);

        // Move title and price into information wrapper
        infoWrapper.appendChild(title);
        infoWrapper.appendChild(price);

        // Add 5-star rating
        const rating = document.createElement("div");

        rating.className =
            "product-rating mt-4 hidden items-center gap-1 text-lg text-[var(--ltn__secondary-color)]";

        rating.innerHTML = `
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
        `;

        infoWrapper.appendChild(rating);

        // Add product description
        const description = document.createElement("p");

        description.className =
            "product-description mt-5 hidden max-w-[600px] font-[var(--ltn__body-font)] text-sm leading-7 text-[var(--ltn__paragraph-color)] sm:text-base";

        description.textContent =
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!";

        infoWrapper.appendChild(description);

        // Find product action buttons
        const actions = imageWrapper.querySelector("div.absolute");

        if (actions) {
            actions.dataset.originalClass = actions.className;
        }

        // Save original classes
        imageWrapper.dataset.originalClass = imageWrapper.className;
        card.dataset.originalClass = card.className;

    });


    // ======= GRID VIEW =======

    gridBtn.addEventListener("click", () => {

        productGrid.className =
            "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3";

        productCards.forEach((card) => {

            const imageWrapper = card.children[0];
            const infoWrapper = card.querySelector(".product-info");

            if (!imageWrapper || !infoWrapper) return;

            const title = infoWrapper.querySelector("h3");
            const rating = infoWrapper.querySelector(".product-rating");
            const description = infoWrapper.querySelector(".product-description");

            const actions = infoWrapper.querySelector("[data-original-class]");

            // Restore card layout
            card.className = card.dataset.originalClass;
            card.classList.add("text-center");

            // Restore image layout
            imageWrapper.className = imageWrapper.dataset.originalClass;

            // Restore product information
            infoWrapper.className = "product-info min-w-0 text-center";

            title.classList.remove("mt-0", "text-xl", "font-normal", "uppercase");
            title.classList.add("mt-4");

            rating.classList.add("hidden");
            rating.classList.remove("flex");

            description.classList.add("hidden");

            // Move actions back into image
            if (actions) {
                imageWrapper.appendChild(actions);
                actions.className = actions.dataset.originalClass;
            }

        });


        // Active Grid Button
        gridBtn.className =
            "flex h-9 w-9 items-center justify-center bg-[var(--ltn__secondary-color)] text-[var(--white)]";

        // Inactive List Button
        listBtn.className =
            "flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ltn__paragraph-color)] transition-colors duration-300 hover:bg-[var(--ltn__secondary-color)] hover:text-[var(--white)]";

    });


    // ======= LIST VIEW =======

    listBtn.addEventListener("click", () => {

        productGrid.className =
            "grid grid-cols-1 gap-6";

        productCards.forEach((card) => {

            const imageWrapper = card.children[0];
            const infoWrapper = card.querySelector(".product-info");

            if (!imageWrapper || !infoWrapper) return;

            const title = infoWrapper.querySelector("h3");
            const rating = infoWrapper.querySelector(".product-rating");
            const description = infoWrapper.querySelector(".product-description");

            const actions =
                imageWrapper.querySelector("div.absolute");

            // Responsive product layout
            card.className =
                "group flex w-full flex-col items-start gap-4 text-left lg:flex-row lg:gap-8";

            // Responsive image size
            imageWrapper.className =
                "product-image-wrapper relative flex h-64 w-full shrink-0 items-center justify-center overflow-hidden bg-[var(--border-color-8)] sm:h-[304px] md:h-[336px] lg:h-[500px] lg:w-2/5";
            // Product information
            infoWrapper.className =
                "product-info min-w-0 w-full flex-1 self-start text-left font-[var(--ltn__body-font)] lg:w-3/5";

            // Product title
            title.classList.remove("mt-4");

            title.classList.add(
                "mt-0",
                "font-[var(--ltn__heading-font)]",
                "text-base",
                "font-semibold",
                "uppercase",
                "text-[var(--ltn__heading-color)]",
                "sm:text-lg",
                "lg:text-xl"
            );

            // Show rating and description
            rating.classList.remove("hidden");
            rating.classList.add("flex");

            description.classList.remove("hidden");

            // Move action buttons to product information
            if (actions) {

                infoWrapper.appendChild(actions);

                actions.className =
                    "relative mt-5 flex w-full max-w-[360px] items-stretch overflow-hidden bg-[var(--ltn__primary-color)] text-[var(--white)] shadow-md sm:mt-7";

            }

        });


        // Inactive Grid Button
        gridBtn.className =
            "flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ltn__paragraph-color)] transition-colors duration-300 hover:bg-[var(--ltn__secondary-color)] hover:text-[var(--white)]";

        // Active List Button
        listBtn.className =
            "flex h-9 w-9 items-center justify-center bg-[var(--ltn__secondary-color)] text-[var(--white)]";

    });

}




const productImages = document.querySelectorAll(".product-image");

productImages.forEach((image) => {
    image.addEventListener("click", () => {
        window.location.href = "./product-details.html";
    });
});

// backToTop icon functionality

const backToTop = document.getElementById("backToTop");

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