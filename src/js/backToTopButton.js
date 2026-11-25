import "../assets/css/style.css";


// backToTop icon functionality

export function initializeBackToTop() {

    const backToTop = document.querySelector("#backToTop a");

    if (!backToTop) {
        console.error("Back to top button not found");
        return;
    }

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            backToTop.classList.remove("hidden");
            backToTop.classList.add("flex");
        } else {
            backToTop.classList.add("hidden");
            backToTop.classList.remove("flex");
        }

    });

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

