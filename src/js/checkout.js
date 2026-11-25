import "../assets/css/style.css";
import { loadLayout } from "./layout.js";


// Load Navbar, Footer and Brand Section
await loadLayout();

// ======= CHECKOUT LOGIN TOGGLE =======

const loginToggle = document.getElementById("loginToggle");
const loginForm = document.getElementById("loginForm");

if (loginToggle && loginForm) {

    loginToggle.addEventListener("click", () => {

        loginForm.classList.toggle("hidden");

    });

}


// ============ CHECKOUT COUPON TOGGLE ============

const couponToggle = document.getElementById("couponToggle");
const couponForm = document.getElementById("couponForm");

if (couponToggle && couponForm) {

    couponToggle.addEventListener("click", () => {

        couponForm.classList.toggle("hidden");

    });

}
