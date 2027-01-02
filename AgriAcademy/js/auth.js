document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Ẩn / hiện mật khẩu
    document.querySelectorAll(".toggle-password").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const input = document.getElementById(targetId);
            if (!input) return;

            const isPassword = input.type === "password";
            input.type = isPassword ? "text" : "password";
            btn.textContent = isPassword ? "Ẩn" : "Hiện";
        });
    });

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");
    const forgotPasswordLink = document.getElementById("forgotPassword");

    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener("click", (e) => {
            e.preventDefault();
            if (loginMessage) {
                loginMessage.textContent = "Vui lòng liên hệ giảng viên hoặc quản trị viên để cấp lại mật khẩu.";
            }
        });
    }

    if (!loginForm) return;

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem("agri_users") || "[]");
        } catch {
            return [];
        }
    }

    function getRedirectByRole(role) {
        switch (String(role || "").toLowerCase()) {
            case "admin":
                return "../admin/dashboard.html";
            case "teacher":
                return "../teacher/dashboard.html";
            case "student":
            default:
                return "../student/home.html";
        }
    }

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const rememberMe = document.getElementById("rememberMe")?.checked;

        const users = getUsers();
        let matchedUser = users.find(
            (u) => String(u.email || "").toLowerCase() === email && u.password === password
        );

        // Fallback cho tài khoản sinh viên mẫu nếu chưa đăng ký qua register.html
        if (!matchedUser && users.length === 0 && email.endsWith("@student.edu.vn") && password.length >= 4) {
            matchedUser = {
                email,
                name: email.split("@")[0],
                role: "student"
            };
        }

        if (!matchedUser) {
            if (loginMessage) {
                loginMessage.textContent = "Email hoặc mật khẩu không đúng, hoặc tài khoản chưa tồn tại.";
            }
            return;
        }

        const sessionUser = {
            email: matchedUser.email,
            name: matchedUser.name || matchedUser.email,
            role: matchedUser.role || "student"
        };

        const storage = rememberMe ? localStorage : sessionStorage;
        localStorage.removeItem("agri_current_user");
        sessionStorage.removeItem("agri_current_user");
        storage.setItem("agri_current_user", JSON.stringify(sessionUser));

        if (loginMessage) {
            loginMessage.textContent = "Đăng nhập thành công, đang chuyển hướng...";
        }

        window.location.href = getRedirectByRole(sessionUser.role);
    });
});
