// ==============================
// AGRIACADEMY - SEASON GUIDE
// ==============================

// Lấy các phần tử HTML
const monthFilter = document.getElementById("monthFilter");
const activityFilter = document.getElementById("activityFilter");

const activityCards = document.querySelectorAll(
    ".season-activity-card"
);

const resultTitle = document.getElementById("seasonResultTitle");
const resultCount = document.getElementById("seasonResultCount");

const emptyMessage = document.getElementById("seasonEmpty");
const resetButton = document.getElementById("resetSeasonFilter");

// ==============================
// FILTER ACTIVITIES
// ==============================

function filterSeasonActivities() {

    const selectedMonth = monthFilter.value;
    const selectedActivity = activityFilter.value;

    let visibleCount = 0;

    activityCards.forEach(card => {

        const month = card.dataset.month;
        const activity = card.dataset.type;

        // Kiểm tra tháng
        const matchesMonth =
            selectedMonth === "all" ||
            month === selectedMonth;

        // Kiểm tra hoạt động
        const matchesActivity =
            selectedActivity === "all" ||
            activity === selectedActivity;

        // Hiển thị hoặc ẩn hoạt động
        if (matchesMonth && matchesActivity) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Cập nhật số lượng
    resultCount.textContent = visibleCount + " hoạt động";

    // Cập nhật tiêu đề
    if (selectedMonth === "all") {
        resultTitle.textContent = "Các hoạt động mùa vụ";
    } else {
        resultTitle.textContent =
            "Hoạt động mùa vụ tháng " + selectedMonth;
    }

    // Thông báo không có kết quả
    emptyMessage.hidden = visibleCount !== 0;
}

// ==============================
// EVENTS
// ==============================

// Khi chọn tháng
monthFilter.addEventListener("change", filterSeasonActivities);

// Khi chọn loại hoạt động
activityFilter.addEventListener("change", filterSeasonActivities);

// Đặt lại bộ lọc
resetButton.addEventListener("click", function () {

    monthFilter.value = "all";
    activityFilter.value = "all";

    filterSeasonActivities();

});

// Khởi tạo
filterSeasonActivities();
