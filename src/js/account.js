import "../assets/css/style.css";
import { loadLayout } from "./layout.js";


// =========== LOAD NAVBAR AND FOOTER ===========

await loadLayout();


// =========== ACCOUNT TAB NAVIGATION ===========

const accountTabs = document.querySelectorAll(".account-tab");
const accountPanels = document.querySelectorAll(".account-panel");

function showTab(tabName) {

    // Hide all panels
    accountPanels.forEach((panel) => {
        panel.classList.add("hidden");
    });

    // Show selected panel
    const selectedPanel = document.getElementById(tabName);

    if (selectedPanel) {
        selectedPanel.classList.remove("hidden");
    }

    // Reset all sidebar buttons
    accountTabs.forEach((tab) => {

        tab.classList.remove(
            "active",
            "bg-[var(--ltn__primary-color-2)]",
            "text-white"
        );

        tab.classList.add("text-[var(--ltn__primary-color)]");
    });

    // Highlight selected sidebar button
    const activeTab = document.querySelector(
        `.account-tab[data-tab="${tabName}"]`
    );

    if (activeTab) {

        activeTab.classList.add(
            "active",
            "bg-[var(--ltn__primary-color-2)]",
            "text-white"
        );

        activeTab.classList.remove("text-[var(--ltn__primary-color)]");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Handle all tab clicks, including buttons inside the dashboard
document.addEventListener("click", (event) => {

    const tabButton = event.target.closest("[data-tab]");

    if (!tabButton) return;

    event.preventDefault();

    showTab(tabButton.dataset.tab);

});


// =========== ORDER VIEW BUTTON ===========

const orderMessage = document.getElementById("orderMessage");

document.querySelectorAll("[data-order]").forEach((button) => {

    button.addEventListener("click", () => {

        const orderId = button.dataset.order;

        orderMessage.textContent =
            `You selected order #${orderId}. Order details will be displayed here.`;

    });

});


// =========== DOWNLOAD BUTTONS ===========

const downloadMessage = document.getElementById("downloadMessage");

document.querySelectorAll("[data-download]").forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        downloadMessage.textContent =
            "Download files have not been connected yet.";

    });

});


// =========== ADDRESS EDITING ===========

const addressForm = document.getElementById("addressForm");
const addressInput = document.getElementById("addressInput");
const addressType = document.getElementById("addressType");
const addressFormTitle = document.getElementById("addressFormTitle");

const addresses = {
    billing: `User Name
123 Flower Street
Kolkata, West Bengal
India - 700001`,

    shipping: `User Name
123 Flower Street
Kolkata, West Bengal
India - 700001`
};


// Open address editor
document.querySelectorAll("[data-edit-address]").forEach((button) => {

    button.addEventListener("click", () => {

        const type = button.dataset.editAddress;

        addressType.value = type;
        addressInput.value = addresses[type];

        addressFormTitle.textContent =
            type === "billing"
                ? "Edit Billing Address"
                : "Edit Shipping Address";

        addressForm.classList.remove("hidden");

        addressForm.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});


// Save address
addressForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const type = addressType.value;
    const newAddress = addressInput.value.trim();

    if (!newAddress) return;

    addresses[type] = newAddress;

    document.getElementById(
        type === "billing" ? "billingAddress" : "shippingAddress"
    ).textContent = newAddress;

    addressForm.classList.add("hidden");

    alert("Address updated successfully!");

});


// Cancel address editing
document.getElementById("cancelAddress").addEventListener("click", () => {

    addressForm.classList.add("hidden");

});


// =========== ACCOUNT DETAILS FORM ===========

const accountForm = document.getElementById("accountForm");
const accountMessage = document.getElementById("accountMessage");

accountForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const displayName = document.getElementById("displayName").value.trim();
    const email = document.getElementById("email").value.trim();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!firstName || !lastName || !displayName || !email) {

        accountMessage.textContent = "Please fill in all account details.";
        return;

    }

    if (newPassword && newPassword !== confirmPassword) {

        accountMessage.textContent = "New passwords do not match.";
        return;

    }

    if (newPassword && newPassword.length < 8) {

        accountMessage.textContent = "Password must contain at least 8 characters.";
        return;

    }

    accountMessage.textContent = "Account details updated successfully!";

    // Update dashboard greeting
    document.querySelector("#dashboard .font-medium").textContent = displayName;

    // Clear password fields
    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";

});


// =========== INITIAL TAB ===========

showTab("dashboard");
