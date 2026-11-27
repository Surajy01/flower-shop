import "./assets/css/style.css";

import { loadLayout } from "./js/layout.js";
import { initializeProductModal } from "./js/productModel.js";
import { initializeAddToCart } from "./js/addtocart.js";
import { initializeWishlistModal } from "./js/wishlistModal.js";

import Swiper from "swiper";
import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import banner1 from "./assets/images/banner1.jpg";
import banner2 from "./assets/images/banner2.jpg";


// ============ LOAD NAVBAR, FOOTER AND OTHER COMPONENTS ============

await loadLayout();


// ============ HERO BACKGROUND IMAGES ============

const bannerElement1 = document.querySelector('[data-banner="1"]');
const bannerElement2 = document.querySelector('[data-banner="2"]');

if (bannerElement1) {
    bannerElement1.style.backgroundImage = `url("${banner1}")`;
}

if (bannerElement2) {
    bannerElement2.style.backgroundImage = `url("${banner2}")`;
}


// ============ HERO SWIPER ============

const heroSwiperElement = document.querySelector(".flowerSwiper");

if (heroSwiperElement) {

    new Swiper(".flowerSwiper", {

        modules: [Navigation, Keyboard],

        cssMode: true,

        slidesPerView: 1,

        navigation: {
            nextEl: ".flower-next",
            prevEl: ".flower-prev",
        },

        keyboard: {
            enabled: true,
        },

        speed: 600,
        loop: true,


    });

}


// ============ Top Products Swiper ============

const topProductsElement = document.querySelector(".topProductsSwiper");

if (topProductsElement) {

    const productDots = document.querySelectorAll(
        ".topProductsPagination button"
    );

    function updateProductDots(activeIndex) {

        productDots.forEach((dot, index) => {

            dot.classList.toggle("is-active", index === activeIndex);

        });

    }

    const topProductsSwiper = new Swiper(".topProductsSwiper", {

        modules: [Navigation],

        slidesPerView: 2,
        slidesPerGroup: 1,
        spaceBetween: 12,
        speed: 600,
        loop: true,

        navigation: {
            nextEl: ".topProductsNext",
            prevEl: ".topProductsPrev",
        },

        breakpoints: {

            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },

            1024: {
                slidesPerView: 4,
                spaceBetween: 24,
            },

        },

        on: {

            init: function () {
                updateProductDots(this.realIndex);
            },

            slideChange: function () {
                updateProductDots(this.realIndex);
            },

        },

    });

    // Click pagination dots
    productDots.forEach((dot) => {

        dot.addEventListener("click", () => {

            const slideIndex = Number(dot.dataset.slide);

            topProductsSwiper.slideToLoop(slideIndex);

        });

    });

}


// ========== BLOG SWIPER ==========

const blogSwiperElement = document.querySelector(".blogSwiper");

if (blogSwiperElement) {

    new Swiper(".blogSwiper", {

        modules: [Navigation, Pagination],

        slidesPerView: 1,
        spaceBetween: 25,
        speed: 600,
        loop: true,

        navigation: {
            nextEl: ".blog-next",
            prevEl: ".blog-prev",
        },

        // Pagination dots
        pagination: {
            el: ".blog-pagination",
            clickable: true,
        },

        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 25,
            },

            1024: {
                slidesPerView: 3,
                spaceBetween: 50,
            },
        },

    });

}

function initializeCountdown() {
    const countdowns = document.querySelectorAll("[data-countdown]");

    countdowns.forEach((countdown) => {
        const endDate = new Date(countdown.dataset.endDate).getTime();

        const daysElement = countdown.querySelector("[data-days]");
        const hoursElement = countdown.querySelector("[data-hours]");
        const minutesElement = countdown.querySelector("[data-minutes]");
        const secondsElement = countdown.querySelector("[data-seconds]");

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = endDate - now;

            if (distance <= 0) {
                daysElement.textContent = "00";
                hoursElement.textContent = "00";
                minutesElement.textContent = "00";
                secondsElement.textContent = "00";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor(
                (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            );
            const minutes = Math.floor(
                (distance % (1000 * 60 * 60)) / (1000 * 60)
            );
            const seconds = Math.floor(
                (distance % (1000 * 60)) / 1000
            );

            daysElement.textContent = String(days).padStart(2, "0");
            hoursElement.textContent = String(hours).padStart(2, "0");
            minutesElement.textContent = String(minutes).padStart(2, "0");
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }

        updateCountdown();

        const interval = setInterval(() => {
            updateCountdown();

            if (endDate <= new Date().getTime()) {
                clearInterval(interval);
            }
        }, 1000);
    });
}

const productImages = document.querySelectorAll(".product-image");

productImages.forEach((image) => {
    image.addEventListener("click", () => {
        window.location.href = "./product-details.html";
    });
});


// ========== INITIALIZE PRODUCT QUICK VIEW MODAL ==========

// Loads productModal.html and handles Search icon clicks
await initializeProductModal();

// Initialize Add to Cart Success Modal
await initializeAddToCart();

// Initialize Wishlist Success Modal
initializeWishlistModal();

// Countdown Timer
initializeCountdown()

