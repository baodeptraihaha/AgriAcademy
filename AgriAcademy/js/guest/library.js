// ==============================
// AGRIACADEMY - CROP LIBRARY
// ==============================

// Lấy các phần tử HTML
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cropCards = document.querySelectorAll(".crop-card");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const resetFilter = document.getElementById("resetFilter");

// Modal chi tiết
const cropModal = document.getElementById("cropModal");
const closeModal = document.getElementById("closeModal");

// Hàm tìm kiếm và lọc cây trồng
function filterCrops() {

    const keyword = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    cropCards.forEach(card => {

        const cropName = card.dataset.name.toLowerCase();
        const cropDescription =
            card.dataset.description.toLowerCase();

        const category = card.dataset.category;

        // Kiểm tra từ khóa
        const matchesKeyword =
            cropName.includes(keyword) ||
            cropDescription.includes(keyword);

        // Kiểm tra danh mục
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        // Hiển thị hoặc ẩn thẻ
        if (matchesKeyword && matchesCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Cập nhật số lượng kết quả
    resultCount.textContent = visibleCount;

    // Hiện thông báo khi không tìm thấy
    emptyMessage.hidden = visibleCount !== 0;
}

// Sự kiện tìm kiếm
searchInput.addEventListener("input", filterCrops);

// Sự kiện lọc danh mục
categoryFilter.addEventListener("change", filterCrops);

// Đặt lại bộ lọc
resetFilter.addEventListener("click", function () {

    searchInput.value = "";
    categoryFilter.value = "all";

    filterCrops();

});

// ==============================
// CROP DETAIL MODAL
// ==============================

cropCards.forEach(card => {

    const detailButton =
        card.querySelector(".crop-detail-btn");

    detailButton.addEventListener("click", function () {

        // Lấy dữ liệu từ thẻ cây trồng
        document.getElementById("modalTitle").textContent =
            card.dataset.name;

        document.getElementById("modalDescription").textContent =
            card.dataset.description;

        document.getElementById("modalSeason").textContent =
            card.dataset.season;

        document.getElementById("modalEnvironment").textContent =
            card.dataset.environment;

        document.getElementById("modalCare").textContent =
            card.dataset.care;

        // Hiển thị modal
        cropModal.hidden = false;

        document.body.style.overflow = "hidden";

        closeModal.focus();

    });

});

// Đóng modal
function hideCropModal() {

    cropModal.hidden = true;

    document.body.style.overflow = "";

}

// Nút đóng
closeModal.addEventListener("click", hideCropModal);

// Click ra ngoài modal để đóng
cropModal.addEventListener("click", function (event) {

    if (event.target === cropModal) {
        hideCropModal();
    }

});

// Nhấn ESC để đóng modal
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !cropModal.hidden) {
        hideCropModal();
    }

});

// Khởi tạo số lượng ban đầu
filterCrops();
