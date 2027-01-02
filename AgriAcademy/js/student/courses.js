document.addEventListener("DOMContentLoaded", () => {
    // Highlight menu Khóa học
    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === "courses.html") {
            link.classList.add("active");
        }
    });

    // Lọc khóa học theo danh mục
    const filterButtons = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.getAttribute("data-filter");
            courseCards.forEach(card => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
});
