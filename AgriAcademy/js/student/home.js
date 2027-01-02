document.addEventListener("DOMContentLoaded", () => {
    // Highlight menu Trang chủ
    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === "home.html") {
            link.classList.add("active");
        }
    });
});
