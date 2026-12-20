var baseUrl = "http://localhost:8085/api/v1/auth"; // Khớp với port backend của bạn

function handleSendEmail() {
    var email = $("#inputEmail").val().trim();

    if (!email) {
        showAlert("Vui lòng nhập email!", "danger");
        return;
    }

    var payload = {
        email: email,
    };

    // Disable nút bấm tránh spam click
    $("#btnSubmit").prop("disabled", true).text("Đang gửi email...");

    $.ajax({
        type: "POST",
        url: baseUrl + "/forgot-password", // Thay bằng URL API gửi email của bạn
        contentType: "application/json",
        data: JSON.stringify(payload),
        success: function (response) {
            showAlert(
                "Yêu cầu đã được gửi! Vui lòng kiểm tra hòm thư email của bạn.",
                "success",
            );
            $("#inputEmail").val("");
        },
        error: function (error) {
            var msg = "Có lỗi xảy ra, vui lòng kiểm tra lại email!";
            if (error.responseJSON && error.responseJSON.message) {
                msg = error.responseJSON.message;
            }
            showAlert(msg, "danger");
        },
        complete: function () {
            $("#btnSubmit").prop("disabled", false).text("GỬI YÊU CẦU");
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
