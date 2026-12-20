const UPDATE_PROFILE_URL = "http://localhost:8085/api/v1/users/profile";
const AVATAR_IMAGE_DIR = "./img_user/";

let toastTimer = null;

function showToast(message, isError = false) {
    var $toast = $("#toastNotification");
    var $icon = $("#toastIcon");

    let displayMsg = message;
    if (typeof message === "object" && message !== null) {
        displayMsg = message.message || JSON.stringify(message);
    } else if (typeof message === "string" && message.trim().startsWith("{")) {
        try {
            const parsed = JSON.parse(message);
            displayMsg = parsed.message || parsed.error || message;
        } catch (e) {
            displayMsg = message;
        }
    }

    $("#toastMessage").text(displayMsg);

    if (isError) {
        $toast.addClass("error-toast");
        $icon.attr("class", "fa-solid fa-circle-xmark");
    } else {
        $toast.removeClass("error-toast");
        $icon.attr("class", "fa-solid fa-circle-check");
    }

    // 1. Reset timer cũ nếu đang chạy
    if (toastTimer) {
        clearTimeout(toastTimer);
    }

    // 2. Tắt class show tạm thời để reset animation nếu Toast đang mở sẵn
    $toast.removeClass("show");

    // 3. Dùng setTimeout 50ms để браузер kịp apply lại CSS transition
    setTimeout(function () {
        $toast.addClass("show");
    }, 50);

    // 4. Đặt thời gian giữ Toast hiển thị đủ 3.5 giây
    toastTimer = setTimeout(function () {
        $toast.removeClass("show");
    }, 3500);
}

$(document).ready(function () {
    // 1. Tải thông tin từ localStorage khi mở trang
    loadProfileFromStorage();

    // Sự kiện bấm nút X để tắt Toast ngay
    $(document).on("click", "#btnCloseToast", function () {
        $("#toastNotification").removeClass("show");
        if (toastTimer) clearTimeout(toastTimer);
    });

    // 2. Bật / Tắt Dropdown Menu ở Navbar
    $("#userMenuToggle").on("click", function (e) {
        e.stopPropagation();
        $("#profileDropdown").toggleClass("show");
    });

    $(document).on("click", function () {
        $("#profileDropdown").removeClass("show");
    });

    // 3. Xử lý Đăng xuất
    $("#btnLogout, #btnSidebarLogout").on("click", function (e) {
        e.preventDefault();
        if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
            localStorage.removeItem("loginInfor");
            window.location.href = "./login.html";
        }
    });

    // 4. Mở Modal Chỉnh sửa thông tin
    $("#btnOpenEditModal").on("click", function () {
        var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};

        $("#editUsername").val(loginInfor.username || "");
        $("#editFullName").val(loginInfor.fullName || "");
        $("#editEmail").val(loginInfor.email || "");
        $("#editAvatar").val(""); // Clear input file
        $("#editAvatarPreview").hide().attr("src", "");

        $("#editModal").css("display", "flex");
    });

    // 5. Đóng Modal
    $("#btnCloseModal, #btnCancelModal").on("click", function () {
        $("#editModal").hide();
    });

    // 6. Preview ảnh khi chọn file từ máy tính
    $("#editAvatar").on("change", function () {
        var file = this.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function (e) {
                $("#editAvatarPreview").attr("src", e.target.result).show();
            };
            reader.readAsDataURL(file);
        } else {
            $("#editAvatarPreview").hide().attr("src", "");
        }
    });

    // 7. Bắt sự kiện Click nút Lưu thay đổi
    $("#btnSaveProfile").on("click", function (e) {
        e.preventDefault();
        handleSaveProfile();
    });
});

/**
 * Đọc dữ liệu từ LocalStorage
 */
function loadProfileFromStorage() {
    var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};
    renderProfileData(loginInfor);
}

/**
 * Hiển thị dữ liệu chữ và nạp ảnh từ đường dẫn tương đối
 */
function renderProfileData(user) {
    var username = user.username || "---";
    var fullName = user.fullName || "---";
    var email = user.email || "---";
    var avatarUrl = user.avatarUrl || "";

    // Nạp text
    $("#navUserName").text(fullName);
    $("#navUserEmail").text(email);
    $("#valUsername").text(username);
    $("#valFullName").text(fullName);
    $("#valEmail").text(email);

    // Nạp ảnh avatar
    if (avatarUrl && avatarUrl.trim() !== "" && avatarUrl !== "null") {
        var fileName = avatarUrl.replace(/^\/+/, "");
        var fullAvatarPath =
            AVATAR_IMAGE_DIR + fileName + "?t=" + new Date().getTime();

        var imgHtml = `<img
        src="${fullAvatarPath}"
        alt="Avatar"
        style="
            width:100%;
            height:100%;
            object-fit:cover;
            border-radius:50%;
        "
    />`;
        $("#navAvatarCircle").empty().html(imgHtml);
        $("#mainBigAvatar").empty().html(imgHtml);
    } else {
        var defaultIcon = '<i class="fa-solid fa-user"></i>';
        $("#navAvatarCircle").empty().html(defaultIcon);
        $("#mainBigAvatar").empty().html(defaultIcon);
    }
}

function handleSaveProfile() {
    var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};
    var token = loginInfor.token || loginInfor.accessToken || "";

    var fullNameVal = $.trim($("#editFullName").val());
    var emailVal = $.trim($("#editEmail").val());

    if (!fullNameVal || !emailVal) {
        showToast("Vui lòng nhập đầy đủ Họ tên và Email!", true);
        return;
    }

    var formData = new FormData();
    formData.append("fullName", fullNameVal);
    formData.append("email", emailVal);

    var avatarInput = $("#editAvatar")[0];
    var hasNewFile = avatarInput && avatarInput.files && avatarInput.files[0];

    if (hasNewFile) {
        formData.append("avatar", avatarInput.files[0]);
    }

    $.ajax({
        url: UPDATE_PROFILE_URL,
        type: "PUT",
        headers: {
            Authorization: "Bearer " + token,
        },
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {
            var resData =
                typeof response === "string" ? JSON.parse(response) : response;

            // Cập nhật localStorage
            loginInfor.fullName = resData.fullName;
            loginInfor.email = resData.email;
            loginInfor.avatarUrl = resData.avatarUrl;

            localStorage.setItem("loginInfor", JSON.stringify(loginInfor));

            // 1. Đóng modal và render lại dữ liệu trước
            $("#editModal").hide();
            renderProfileData(loginInfor);

            // 2. Trì hoãn 100ms rồi mới bật Toast để tránh xung đột re-render DOM
            setTimeout(function () {
                showToast("Cập nhật thông tin thành công!");
            }, 100);
        },
        error: function (xhr) {
            var errorMsg =
                xhr.responseJSON?.message ||
                xhr.responseText ||
                "Lỗi cập nhật (Mã lỗi " + xhr.status + ")";
            showToast(errorMsg, true);
        },
    });
}
