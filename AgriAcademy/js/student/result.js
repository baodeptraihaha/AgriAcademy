document.addEventListener("DOMContentLoaded", () => {
    const resultScoreEl = document.getElementById("resultScore");
    const resultMessageEl = document.getElementById("resultMessage");
    if (!resultScoreEl || !resultMessageEl) return;

    const score = parseInt(localStorage.getItem("quizScore") || "0", 10);
    const total = parseInt(localStorage.getItem("quizTotal") || "3", 10);

    resultScoreEl.textContent = `${score}/${total}`;

    if (score === total) {
        resultMessageEl.textContent = "Xuất sắc! Bạn đã nắm vững kiến thức nông nghiệp bền vững.";
    } else if (score >= total / 2) {
        resultMessageEl.textContent = "Làm tốt lắm! Bạn có thể ôn lại bài học để đạt điểm tối đa.";
    } else {
        resultMessageEl.textContent = "Hãy xem lại bài giảng và thử làm lại bài kiểm tra nhé!";
    }
    const quizTitle = localStorage.getItem("quizTitle") || "Bài kiểm tra";

});
