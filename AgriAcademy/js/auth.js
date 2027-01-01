
// ======================================
// AGRIACADEMY - AUTHENTICATION
// ======================================

const USERS_KEY = "agriacademy_users";
const CURRENT_USER_KEY = "agriacademy_current_user";

// Lấy danh sách tài khoản
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Lưu danh sách tài khoản
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Mã hóa mật khẩu SHA-256
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Hiển thị thông báo
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "form-message " + type;
}

// ======================================
// TOGGLE PASSWORD
// ======================================

document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function () {

        const input = document.getElementById(this.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "Ẩn";
        } else {
            input.type = "password";
            this.textContent = "Hiện";
        }

    });

});

// ======================================
// REGISTER
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("registerName")
            .value.trim();

        const email = document.getElementById("registerEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("registerPassword")
            .value;

        const confirmPassword = document.getElementById("confirmPassword")
            .value;

        const agreeTerms = document.getElementById("agreeTerms").checked;

        const message = document.getElementById("registerMessage");

        // Kiểm tra họ tên
        if (name.length < 2) {
            showMessage(message, "Họ tên phải có ít nhất 2 ký tự.", "error");
            return;
        }

        // Kiểm tra email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showMessage(message, "Email không hợp lệ.", "error");
            return;
        }

        // Kiểm tra mật khẩu
        if (password.length < 6) {
            showMessage(message, "Mật khẩu phải có ít nhất 6 ký tự.", "error");
            return;
        }

        // Xác nhận mật khẩu
        if (password !== confirmPassword) {
            showMessage(message, "Mật khẩu xác nhận không khớp.", "error");
            return;
        }

        // Kiểm tra điều khoản
        if (!agreeTerms) {
            showMessage(message, "Bạn cần đồng ý với điều khoản sử dụng.", "error");
            return;
        }

        const users = getUsers();

        // Kiểm tra email đã tồn tại
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showMessage(message, "Email này đã được đăng ký.", "error");
            return;
        }

        try {

            const hashedPassword = await hashPassword(password);

            // Tạo tài khoản sinh viên
            const newUser = {
                id: Date.now().toString(),
                name: name,
                email: email,
                password: hashedPassword,
                role: "student",
                createdAt: new Date().toISOString()
            };

            users.push(newUser);

            saveUsers(users);

            showMessage(
                message,
                "Đăng ký thành công! Đang chuyển đến trang đăng nhập...",
                "success"
            );

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {

            showMessage(
                message,
                "Không thể xử lý đăng ký. Hãy thử lại.",
                "error"
            );

            console.error(error);

        }

    });

}

// ======================================
// LOGIN
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("loginPassword")
            .value;

        const rememberMe = document.getElementById("rememberMe").checked;

        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            showMessage(message, "Vui lòng nhập đầy đủ thông tin.", "error");
            return;
        }

        try {

            const users = getUsers();

            const hashedPassword = await hashPassword(password);

            const user = users.find(item =>
                item.email === email &&
                item.password === hashedPassword
            );

            if (!user) {

                showMessage(
                    message,
                    "Email hoặc mật khẩu không chính xác.",
                    "error"
                );

                return;
            }

            // Thông tin phiên đăng nhập, không lưu mật khẩu
            const currentUser = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            // Xóa phiên cũ
            localStorage.removeItem(CURRENT_USER_KEY);
            sessionStorage.removeItem(CURRENT_USER_KEY);

            // Lưu phiên đăng nhập
            if (rememberMe) {
                localStorage.setItem(
                    CURRENT_USER_KEY,
                    JSON.stringify(currentUser)
                );
            } else {
                sessionStorage.setItem(
                    CURRENT_USER_KEY,
                    JSON.stringify(currentUser)
                );
            }

            showMessage(
                message,
                "Đăng nhập thành công! Đang chuyển trang...",
                "success"
            );

            // Điều hướng theo vai trò
            setTimeout(() => {

                if (user.role === "teacher") {
                    window.location.href = "../teacher/dashboard.html";

                } else if (user.role === "student") {
                    window.location.href = "../student/dashboard.html";

                } else if (user.role === "admin") {
                    window.location.href = "../admin/dashboard.html";

                } else {
                    window.location.href = "../../index.html";
                }

            }, 800);

        } catch (error) {

            showMessage(
                message,
                "Có lỗi xảy ra. Hãy thử lại.",
                "error"
            );

            console.error(error);

        }

    });

}

// ======================================
// FORGOT PASSWORD
// ======================================

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        alert(
            "Chức năng khôi phục mật khẩu sẽ được phát triển trong phiên bản tiếp theo."
        );

    });

}

// ======================================
// FOOTER YEAR
// ======================================

const authCurrentYear = document.getElementById("currentYear");

if (authCurrentYear) {
    authCurrentYear.textContent = new Date().getFullYear();
}
