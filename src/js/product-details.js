import "../assets/css/style.css";

import { loadLayout } from "./layout.js";
import { initializeProductModal } from "./productModel.js";
import { initializeAddToCart } from "./addtocart.js";
import { initializeWishlistModal } from "./wishlistModal.js";
import { initializeProductQuantity } from "./quantity.js";

import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";


// Load Navbar, Footer and Brand Section
await loadLayout();

// Initialize Product Modal
await initializeProductModal();

// Initialize Add to Cart Modal
await initializeAddToCart();

// Initialize Wishlist Modal
await initializeWishlistModal();


// ====== PRODUCT IMAGE GALLERY ======

const mainProductImage = document.getElementById("mainProductImage");
const productThumbnails = document.querySelectorAll(".product-thumbnail");

if (mainProductImage && productThumbnails.length) {

    productThumbnails.forEach((thumbnail) => {

        thumbnail.addEventListener("click", () => {

            const thumbnailImage = thumbnail.querySelector("img");

            if (!thumbnailImage) return;

            // Change main image
            mainProductImage.src = thumbnailImage.src;
            mainProductImage.alt = thumbnailImage.alt;

            // Remove active border
            productThumbnails.forEach((item) => {

                item.classList.remove(
                    "border-[var(--ltn__secondary-color)]"
                );

                item.classList.add("border-transparent");

            });

            // Add active border
            thumbnail.classList.remove("border-transparent");

            thumbnail.classList.add(
                "border-[var(--ltn__secondary-color)]"
            );

        });

    });

}


// ============ PRODUCT DETAILS TABS ============

const productTabs = document.querySelectorAll(".product-tab");
const productTabContents = document.querySelectorAll(".product-tab-content");

productTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const targetTab = tab.dataset.tab;

        // Hide all tab contents
        productTabContents.forEach((content) => {
            content.classList.add("hidden");
        });

        // Remove active styles
        productTabs.forEach((item) => {

            item.classList.remove("bg-[var(--ltn__secondary-color)]");

            item.classList.add("bg-[var(--ltn__primary-color)]");

        });

        // Show selected content
        document.getElementById(targetTab)?.classList.remove("hidden");

        // Active selected tab
        tab.classList.remove("bg-[var(--ltn__primary-color)]");

        tab.classList.add("bg-[var(--ltn__secondary-color)]");

    });

});


// ============ RELATED PRODUCTS SWIPER ============

const relatedSwiperElement = document.querySelector(".relatedSwiper");

if (relatedSwiperElement) {

    new Swiper(".relatedSwiper", {

        modules: [Navigation],

        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,

        navigation: {
            nextEl: ".related-next",
            prevEl: ".related-prev",
        },

        breakpoints: {

            // Small screens
            0: {
                slidesPerView: 1,
                spaceBetween: 20,
            },

            // Medium screens
            768: {
                slidesPerView: 2,
                spaceBetween: 24,
            },

            // Large screens
            1024: {
                slidesPerView: 4,
                spaceBetween: 40,
            },

        },

    });

}


// ============ PRODUCT QUANTITY ============

initializeProductQuantity();
