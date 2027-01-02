document.addEventListener("DOMContentLoaded", () => {
    const lessons = {
        lesson1: {
            index: 0,
            key: "lesson1Done",
            badge: "BÀI 1 / 3",
            title: "Tổng quan về nông nghiệp bền vững và chọn giống",
            video: "Video bài giảng: Bài 1 - Nông nghiệp bền vững",
            summary:
                "Nông nghiệp bền vững tập trung vào việc đáp ứng nhu cầu hiện tại mà không làm suy giảm tài nguyên đất, nước và hệ sinh thái cho tương lai. Việc chọn giống khỏe và luân canh hợp lý giúp giảm đáng kể sâu bệnh."
        },
        lesson2: {
            index: 1,
            key: "lesson2Done",
            badge: "BÀI 2 / 3",
            title: "Kỹ thuật làm đất, cải tạo pH và quản lý nước mùa vụ",
            video: "Video bài giảng: Bài 2 - Đất & Nước mùa vụ",
            summary:
                "Kiểm tra độ pH trước vụ, kết hợp phân bón hữu cơ và tưới tiết kiệm (như tưới nhỏ giọt) giúp giữ ẩm vùng rễ, hạn chế rửa trôi dinh dưỡng và giảm ngập úng."
        },
        lesson3: {
            index: 2,
            key: "lesson3Done",
            badge: "BÀI 3 / 3",
            title: "Ứng dụng IoT, quản lý dịch hại tổng hợp (IPM) và thu hoạch",
            video: "Video bài giảng: Bài 3 - IoT & Dịch hại",
            summary:
                "Cảm biến độ ẩm đất hỗ trợ điều tiết tưới chính xác, kết hợp thiên địch sinh học và nhật ký canh tác số giúp tối ưu chi phí, nâng cao chất lượng nông sản khi thu hoạch."
        }
    };

    const order = ["lesson1", "lesson2", "lesson3"];

    const badgeEl = document.getElementById("lessonBadge");
    const titleEl = document.getElementById("lessonTitle");
    const videoEl = document.getElementById("lessonVideoTitle");
    const summaryEl = document.getElementById("lessonSummary");
    const completeBtn = document.getElementById("completeLessonBtn");
    const prevBtn = document.getElementById("prevLessonBtn");
    const nextBtn = document.getElementById("nextLessonBtn");
    const items = document.querySelectorAll("#lessonList .lesson-item");

    if (!titleEl || !completeBtn) return;

    const params = new URLSearchParams(window.location.search);
    const initialId = lessons[params.get("lesson")] ? params.get("lesson") : "lesson1";
    let currentId = initialId;

    function isCompleted(lessonId) {
        return localStorage.getItem(lessons[lessonId].key) === "true";
    }

    function syncListState() {
        items.forEach((item) => {
            const id = item.getAttribute("data-lesson");
            const statusEl = item.querySelector(".lesson-status");
            const done = isCompleted(id);

            item.classList.toggle("completed", done);
            item.style.borderColor = id === currentId ? "var(--primary)" : "";

            if (statusEl) {
                statusEl.textContent = done ? "●" : "○";
            }
        });
    }

    function renderLesson(lessonId) {
        currentId = lessons[lessonId] ? lessonId : "lesson1";
        const data = lessons[currentId];

        if (badgeEl) badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        if (videoEl) videoEl.textContent = data.video;
        if (summaryEl) summaryEl.textContent = data.summary;

        const done = isCompleted(currentId);
        completeBtn.textContent = done ? "Đã hoàn thành bài học" : "Đánh dấu hoàn thành";
        completeBtn.classList.toggle("btn-primary", !done);
        completeBtn.classList.toggle("btn-outline", done);

        const currentIdx = order.indexOf(currentId);
        if (prevBtn) prevBtn.disabled = currentIdx === 0;
        if (nextBtn) nextBtn.disabled = currentIdx === order.length - 1;

        syncListState();
    }

    items.forEach((item) => {
        const trigger = item.querySelector("[data-select-lesson]");
        if (!trigger) return;
        trigger.addEventListener("click", () => {
            renderLesson(trigger.getAttribute("data-select-lesson"));
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            const idx = order.indexOf(currentId);
            if (idx > 0) renderLesson(order[idx - 1]);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const idx = order.indexOf(currentId);
            if (idx < order.length - 1) renderLesson(order[idx + 1]);
        });
    }

    completeBtn.addEventListener("click", () => {
        const data = lessons[currentId];
        localStorage.setItem(data.key, "true");
        renderLesson(currentId);
        alert(`Chúc mừng! Bạn đã hoàn thành ${data.badge}.`);
    });

    renderLesson(currentId);
});
