var baseUrl = "http://localhost:8085/api/v1/auth"; // Khớp với port backend của bạn

function handleChangePassword() {
    // 1. Trích xuất id và token từ URL (URL dạng: change_password.html?id=...&token=...)
    var urlParams = new URLSearchParams(window.location.search);
    var userId = urlParams.get("id");
    var token = urlParams.get("token");

    if (!userId || !token) {
        showAlert(
            "Đường dẫn xác thực không hợp lệ hoặc thiếu thông tin!",
            "danger",
        );
        return;
    }

    var newPassword = $("#newPassword").val().trim();
    var confirmPassword = $("#confirmPassword").val().trim();

    // 2. Kiểm tra mật khẩu phía Client
    if (newPassword.length < 6) {
        showAlert("Mật khẩu mới phải chứa ít nhất 6 ký tự!", "danger");
        return;
    }

    if (newPassword !== confirmPassword) {
        showAlert("Mật khẩu xác nhận không trùng khớp!", "danger");
        return;
    }

    // 3. Khởi tạo Payload khớp với ChangePasswordForm trong DTO Spring Boot
    var payload = {
        id: parseInt(userId),
        token: token,
        newPassword: newPassword,
    };

    // Vô hiệu hóa nút trong quá trình xử lý
    $("#btnSubmit")
        .prop("disabled", true)
        .html('<i class="fa-solid fa-spinner fa-spin"></i> ĐANG XỬ LÝ...');

    // 4. Gửi Request AJAX lên Backend
    // 4. Gửi Request AJAX lên Backend
    $.ajax({
        type: "PUT",
        url: baseUrl + "/change-password",
        contentType: "application/json",
        data: JSON.stringify(payload),
        success: function (response) {
            showAlert(
                "Đổi mật khẩu thành công! Đang chuyển hướng về trang đăng nhập...",
                "success",
            );
            $("#changePasswordForm")[0].reset();

            // Chuyển hướng sang login sau 2 giây
            setTimeout(function () {
                window.location.href = "./login.html";
            }, 2000);
        },
        error: function (error) {
            var msg = "Có lỗi xảy ra, vui lòng thử lại!";
            if (error.responseJSON && error.responseJSON.message) {
                msg = error.responseJSON.message;
            } else if (error.responseText) {
                try {
                    var errObj = JSON.parse(error.responseText);
                    if (errObj.message) msg = errObj.message;
                } catch (e) {}
            }
            showAlert(msg, "danger");
        },
        complete: function () {
            $("#btnSubmit")
                .prop("disabled", false)
                .html('<i class="fa-solid fa-key"></i> ĐỔI MẬT KHẨU');
        },
    });
}

function showAlert(message, type) {
    var alertBox = $("#alertBox");
    alertBox
        .removeClass("alert-danger alert-success")
        .addClass("alert-" + type)
        .text(message)
        .fadeIn();
}
