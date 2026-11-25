
export async function initializeCartSidebar() {
    // Prevent loading the sidebar more than once
    if (document.getElementById("cartSidebar")) return;

    try {
        const response = await fetch("/src/components/cartSidebar.html");

        if (!response.ok) {
            throw new Error("Cart sidebar could not be loaded");
        }

        const sidebarHTML = await response.text();

        document.body.insertAdjacentHTML("beforeend", sidebarHTML);

        const sidebar = document.getElementById("cartSidebar");
        const overlay = document.getElementById("cartSidebarOverlay");

        function openCartSidebar() {
            sidebar.classList.remove("translate-x-full");
            overlay.classList.remove("invisible", "opacity-0");
            document.body.classList.add("overflow-hidden");
        }

        function closeCartSidebar() {
            sidebar.classList.add("translate-x-full");
            overlay.classList.add("opacity-0");

            setTimeout(() => {
                overlay.classList.add("invisible");
            }, 300);

            document.body.classList.remove("overflow-hidden");
        }

        // Open cart
        document.addEventListener("click", (event) => {
            const cartButton = event.target.closest("[data-cart-toggle]");

            if (cartButton) {
                event.preventDefault();
                openCartSidebar();
            }
        });

        // Close cart
        document.addEventListener("click", (event) => {
            if (
                event.target.closest("[data-cart-close]") ||
                event.target === overlay
            ) {
                closeCartSidebar();
            }
        });

        // Close with Escape key
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeCartSidebar();
            }
        });

    } catch (error) {
        console.error("Cart sidebar error:", error);
    }
}
