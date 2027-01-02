document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-links a").forEach((link) => {
        if (link.getAttribute("href") === "quiz.html") {
            link.classList.add("active");
        }
    });

    const quizForm = document.getElementById("quizForm");
    const tabs = document.querySelectorAll("#quizSetTabs .filter-btn");
    const sets = document.querySelectorAll(".quiz-set");
    if (!quizForm || !sets.length) return;

    const quizBank = {
        quiz1: {
            title: "Bài 1: Nông nghiệp bền vững",
            answers: { q1: "b", q2: "a", q3: "c" }
        },
        quiz2: {
            title: "Bài 2: Đất & Nước mùa vụ",
            answers: { q2_1: "a", q2_2: "b", q2_3: "c" }
        },
        quiz3: {
            title: "Bài 3: IoT & Dịch hại",
            answers: { q3_1: "a", q3_2: "b", q3_3: "c" }
        }
    };

    let activeSet = "quiz1";

    function syncRequired(setKey) {
        sets.forEach((section) => {
            const isActive = section.getAttribute("data-quiz-set") === setKey;
            section.style.display = isActive ? "block" : "none";
            section.querySelectorAll('input[type="radio"]').forEach((input) => {
                input.required = isActive;
            });
        });
    }

    syncRequired(activeSet);

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            activeSet = tab.getAttribute("data-quiz-set");
            tabs.forEach((t) => t.classList.toggle("active", t === tab));
            syncRequired(activeSet);
        });
    });

    quizForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const currentQuiz = quizBank[activeSet] || quizBank.quiz1;
        const answers = currentQuiz.answers;
        const keys = Object.keys(answers);

        let score = 0;
        keys.forEach((key) => {
            const selected = quizForm.querySelector(`input[name="${key}"]:checked`);
            if (selected && selected.value === answers[key]) {
                score++;
            }
        });

        localStorage.setItem("quizScore", String(score));
        localStorage.setItem("quizTotal", String(keys.length));
        localStorage.setItem("quizTitle", currentQuiz.title);

        const history = JSON.parse(localStorage.getItem("agri_quiz_history") || "{}");
        history[activeSet] = { score, total: keys.length, title: currentQuiz.title };
        localStorage.setItem("agri_quiz_history", JSON.stringify(history));

        window.location.href = "result.html";
    });
});
