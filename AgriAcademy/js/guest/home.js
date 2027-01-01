// ==============================
// AGRIACADEMY - HOME JAVASCRIPT
// ==============================

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// Automatically update copyright year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}