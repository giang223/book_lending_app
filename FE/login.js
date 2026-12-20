var baseUrl = "http://localhost:8085/api/v1/auth";

// Hàm hiển thị Toast Notification
function showToast(message, isError = false) {
    var $toast = $("#toastNotification");
    var $icon = $("#toastIcon");

    $("#toastMessage").text(message);

    if (isError) {
        $toast.addClass("error-toast");
        $icon.attr("class", "fa-solid fa-circle-xmark");
    } else {
        $toast.removeClass("error-toast");
        $icon.attr("class", "fa-solid fa-circle-check");
    }

    $toast.addClass("show");

    // Tự động ẩn Toast sau 3 giây
    setTimeout(function () {
        $toast.removeClass("show");
    }, 3000);
}

function handleLogin() {
    var inputUsername = $("#inputUsername").val().trim();
    var inputPassword = $("#inputPassword").val().trim();

    if (!inputUsername || !inputPassword) {
        showToast("Vui lòng nhập đầy đủ thông tin!", true);
        return;
    }

    var acc = {
        username: inputUsername,
        password: inputPassword,
    };

    $.ajax({
        type: "POST",
        url: baseUrl + "/login",
        contentType: "application/json",
        data: JSON.stringify(acc),
        success: function (response) {
            var userRole = response.role;
            var userEmail = response.email;
            var userFullName = response.fullName;
            var loginInfo = {
                username: inputUsername,
                token: response.token,
                fullName: userFullName,
                email: userEmail,
                role: userRole,
                avatarUrl: response.avatarUrl,
            };

            // 1. Lưu thông tin đăng nhập vào LocalStorage
            localStorage.setItem("loginInfor", JSON.stringify(loginInfo));

            // 2. Bật Toast thông báo thành công
            showToast("Đăng nhập thành công! Đang chuyển hướng...");

            // 3. Hoãn 1.5 giây để người dùng kịp thấy Toast trượt ra rồi mới chuyển hướng
            setTimeout(function () {
                if (userRole === "ADMIN") {
                    window.open("./overview.html", "_self");
                } else if (userRole === "MEMBER") {
                    window.open("./user_book.html", "_self");
                } else {
                    showToast("Tài khoản chưa được phân quyền hợp lệ!", true);
                }
            }, 1500);
        },
        error: function (xhr) {
            // Lấy thông báo lỗi chi tiết từ server nếu có
            var errorMsg =
                "Sai thông tin đăng nhập hoặc tài khoản không tồn tại!";
            showToast(errorMsg, true);
        },
    });
}
