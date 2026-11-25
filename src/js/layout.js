import { initializeCartSidebar } from "./cartSidebar.js";
import { initializeBackToTop } from "./backToTopButton.js";

// Load Reusable HTML Components

async function loadComponent(selector, filePath) {

    const element = document.querySelector(selector);

    if (!element) {
        console.error(`Element ${selector} not found`);
        return;
    }

    try {

        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Failed to load ${filePath}`);
        }

        element.innerHTML = await response.text();

    } catch (error) {

        console.error(error);

    }
}


// Mobile Navbar Functionality

function initializeNavbar() {

    const menuOpen = document.getElementById("menu-open");
    const menuClose = document.getElementById("menu-close");
    const sidebar = document.getElementById("mobile-sidebar");
    const overlay = document.getElementById("sidebar-overlay");

    if (!menuOpen || !menuClose || !sidebar || !overlay) return;


    function openSidebar() {

        sidebar.classList.remove("-translate-x-full");

        overlay.classList.remove(
            "invisible",
            "opacity-0",
            "pointer-events-none"
        );

        menuOpen.setAttribute("aria-expanded", "true");

        document.body.classList.add("overflow-hidden");
    }


    function closeSidebar() {

        sidebar.classList.add("-translate-x-full");

        overlay.classList.add(
            "invisible",
            "opacity-0",
            "pointer-events-none"
        );

        menuOpen.setAttribute("aria-expanded", "false");

        document.body.classList.remove("overflow-hidden");
    }


    menuOpen.addEventListener("click", openSidebar);
    menuClose.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);


    // Close using Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeSidebar();
        }

    });


    // Close on desktop screen
    window.addEventListener("resize", () => {

        if (window.innerWidth >= 992) {
            closeSidebar();
        }

    });

}


// Desktop Sticky Navbar Functionality


function initializeStickyNavbar() {

    const navbar = document.getElementById("desktopSubNavbar");
    const navbarSpacer = document.getElementById("desktopNavSpacer");
    const navbarContainer = document.getElementById("desktopNavContainer");
    const stickyLogo = document.getElementById("stickyLogo");

    if (!navbar || !navbarSpacer || !navbarContainer || !stickyLogo) {
        console.error("Sticky navbar elements not found.");
        return;
    }

    function handleNavbarScroll() {

        // Disable sticky navbar on mobile
        if (window.innerWidth < 992) {

            navbar.classList.remove(
                "fixed",
                "top-0",
                "left-0",
                "right-0",
                "shadow-md"
            );

            navbar.classList.add("relative");

            navbarSpacer.classList.add("hidden");
            stickyLogo.classList.add("hidden");

            navbarContainer.classList.remove("justify-between");
            navbarContainer.classList.add("justify-center");

            return;
        }

        // Normal navbar at the top
        if (window.scrollY <= 153) {

            navbar.classList.remove(
                "fixed",
                "top-0",
                "left-0",
                "right-0",
                "shadow-md"
            );

            navbar.classList.add("relative");

            navbarSpacer.classList.add("hidden");
            stickyLogo.classList.add("hidden");

            navbarContainer.classList.remove("justify-between");
            navbarContainer.classList.add("justify-center");

            return;
        }

        // Keep navbar fixed at the top
        navbar.classList.remove("relative", "-translate-y-full");

        navbar.classList.add(
            "fixed",
            "top-0",
            "left-0",
            "right-0",
            "shadow-md"
        );

        navbarSpacer.classList.remove("hidden");

        stickyLogo.classList.remove("hidden");

        navbarContainer.classList.remove("justify-center");
        navbarContainer.classList.add("justify-between");

    }

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    window.addEventListener("resize", handleNavbarScroll);

    handleNavbarScroll();
}



// Load Navbar and Footer

export async function loadLayout() {

    await Promise.all([

        loadComponent(
            "#navbar",
            "/src/components/navbar.html"
        ),

        loadComponent(
            "#footer",
            "/src/components/footer.html"
        ),

        loadComponent(
            "#brand",
            "/src/components/brand.html"
        ),
        loadComponent(
            "#backToTop",
            "/src/components/backToTopButton.html"
        )

    ]);

    // Initialize after navbar HTML is loaded
    initializeNavbar();

    // Initialize desktop sticky navbar
    initializeStickyNavbar();

    await initializeCartSidebar();

    initializeBackToTop();

}
