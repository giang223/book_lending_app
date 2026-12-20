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

function handleRegister() {
    var username = $("#inputUsername").val().trim();
    var password = $("#inputPassword").val().trim();
    var fullName = $("#inputFullName").val().trim();
    var email = $("#inputEmail").val().trim();

    // 1. Kiểm tra Client Validate cơ bản
    if (!username || !password || !fullName || !email) {
        showToast("Vui lòng điền đầy đủ tất cả thông tin!", true);
        return;
    }

    var registerData = {
        username: username,
        password: password,
        fullName: fullName,
        email: email,
    };

    // 2. Gửi request đăng ký đến Backend
    $.ajax({
        type: "POST",
        url: baseUrl + "/register",
        contentType: "application/json",
        data: JSON.stringify(registerData),
        success: function (response) {
            showToast("Đăng ký thành công! Đang chuyển đến trang đăng nhập...");

            // Hoãn 1.5s để người dùng kịp đọc Toast thông báo
            setTimeout(function () {
                window.location.href = "./login.html";
            }, 1500);
        },
        error: function (xhr) {
            // Hiển thị thông báo lỗi chi tiết từ Validation Backend trả về
            if (xhr.responseJSON && xhr.responseJSON.message) {
                showToast("Lỗi đăng ký: " + xhr.responseJSON.message, true);
            } else {
                showToast("Đăng ký thất bại!", true);
            }
        },
    });
}
