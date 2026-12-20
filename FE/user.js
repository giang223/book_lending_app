var users = [];
var v_idUpdate = -1;
var baseUrl = "http://localhost:8085/api/v1/users";
var borrowUrl = "http://localhost:8085/api/v1/borrow_records";
var pageNumber = 0;
var pageSize = 10;
var sortDirection = "desc";

// Lưu danh sách chi tiết sách đang mượn
var currentBorrowingDetailsMap = {};

// Kiểm tra bảo mật lấy token đăng nhập
var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};
if (!loginInfor || !loginInfor.token) {
    window.location.href = "./login.html";
}

// Hiển thị tên người dùng trên Navbar
var usernameDisplay = loginInfor.username;
$("#welcomeUser").text("Xin chào " + usernameDisplay);

loadData();

function loadData() {
    var usernameSearch = $("#searchUsername").val() || "";
    var fullNameSearch = $("#searchFullName").val() || "";
    var emailSearch = $("#searchEmail").val() || "";

    var subUrl = `?username=${usernameSearch}&fullName=${fullNameSearch}&email=${emailSearch}&role=MEMBER&size=${pageSize}&sort=id,${sortDirection}&page=${pageNumber}`;

    $.when(
        $.ajax({
            type: "GET",
            url: baseUrl + subUrl,
            dataType: "JSON",
            beforeSend: function (xhr) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            },
        }),
        $.ajax({
            type: "GET",
            url: `${borrowUrl}?page=0&size=1000`,
            dataType: "JSON",
            beforeSend: function (xhr) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            },
        }),
    )
        .done(function (userRes, borrowRes) {
            var response = userRes[0];
            var borrowData = borrowRes[0].content
                ? borrowRes[0].content
                : borrowRes[0];

            users = response.content ? response.content : response;

            currentBorrowingDetailsMap = {};
            if (Array.isArray(borrowData)) {
                borrowData.forEach((record) => {
                    let uId =
                        record.userId || (record.user ? record.user.id : null);
                    let uName = record.userUsername;

                    if (record.details && record.details.length > 0) {
                        record.details.forEach((detail) => {
                            let status = detail.status;
                            if (status === "BORROWED") {
                                let item = {
                                    bookTitle: detail.bookTitle || "N/A",
                                    bookId: detail.bookId || "N/A",
                                    borrowRecordId: record.id,
                                    borrowDate: record.borrowDate || "N/A",
                                    dueDate: detail.dueDate || "N/A",
                                };

                                let key = uId ? uId : uName;
                                if (key) {
                                    if (!currentBorrowingDetailsMap[key]) {
                                        currentBorrowingDetailsMap[key] = [];
                                    }
                                    currentBorrowingDetailsMap[key].push(item);
                                }
                            }
                        });
                    }
                });
            }

            // Render Table
            var tableContent = "";
            if (!users || users.length === 0) {
                tableContent =
                    "<tr><td colspan='6' class='text-muted' style='padding: 30px;'>Không tìm thấy thành viên nào</td></tr>";
            } else {
                for (let i = 0; i < users.length; i++) {
                    if (
                        users[i].role &&
                        users[i].role.toUpperCase() === "ADMIN"
                    ) {
                        continue;
                    }

                    let userKey = users[i].id;
                    let borrowedList =
                        currentBorrowingDetailsMap[userKey] ||
                        currentBorrowingDetailsMap[users[i].username] ||
                        [];
                    let countBorrowing =
                        users[i].borrowingCount !== undefined
                            ? users[i].borrowingCount
                            : borrowedList.length;

                    let borrowCellContent = "";
                    if (countBorrowing > 0) {
                        borrowCellContent = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
            <span class="badge-pill-borrowing">${countBorrowing} cuốn</span>
            <button class='btn-action-detail' onclick='onShowBorrowDetail(${users[i].id}, "${users[i].username}")'>
                Chi tiết
            </button>
        </div>
    `;
                    } else {
                        borrowCellContent = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
            <span class="badge-pill-zero">0 cuốn</span>
            <button class='btn btn-default btn-xs' disabled style="border-radius: 6px; opacity: 0.6;">
                Chi tiết
            </button>
        </div>
    `;
                    }

                    tableContent += "<tr>";
                    tableContent += "<td>" + users[i].id + "</td>";
                    tableContent +=
                        "<td class='text-left'>" + users[i].username + "</td>";
                    tableContent +=
                        "<td class='text-left'>" + users[i].fullName + "</td>";
                    tableContent +=
                        "<td class='text-left'>" + users[i].email + "</td>";
                    tableContent += "<td>" + borrowCellContent + "</td>";
                    tableContent +=
                        "<td>" +
                        "<div class='action-buttons'>" +
                        "<button class='btn-action-edit' onclick='onHandleEdit(" +
                        users[i].id +
                        ")'>Sửa</button>" +
                        "<button class='btn-action-delete' onclick='onDelete(" +
                        users[i].id +
                        ")'>Xóa</button>" +
                        "</div>" +
                        "</td>";
                    tableContent += "</tr>";
                }
            }

            $("#tableBody").empty().append(tableContent);

            // Render Phân trang
            if (response.totalPages !== undefined) {
                renderPagination(response.totalPages);
            }
        })
        .fail(function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn hoặc không hợp lệ!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
            } else {
                alert("Lấy danh sách thành viên thất bại!");
            }
        });
}

function onShowBorrowDetail(userId, username) {
    $("#modalBorrowUsername").text(username);

    let list =
        currentBorrowingDetailsMap[userId] ||
        currentBorrowingDetailsMap[username] ||
        [];

    var bodyHtml = "";
    if (list.length === 0) {
        bodyHtml =
            "<tr><td colspan='5' class='text-muted'>Thành viên này hiện không mượn cuốn sách nào!</td></tr>";
    } else {
        list.forEach((item) => {
            bodyHtml += `<tr>
                <td class="text-left"><strong>${item.bookTitle}</strong></td>
                <td><span class="label label-primary">#${item.bookId}</span></td>
                <td>#${item.borrowRecordId}</td>
                <td>${item.borrowDate}</td>
                <td><span class="text-danger" style="font-weight: bold;">${item.dueDate}</span></td>
            </tr>`;
        });
    }

    $("#tableUserBorrowBody").html(bodyHtml);
    $("#modalUserBorrowDetail").modal("show");
}

function resetSearch() {
    $("#searchUsername").val("");
    $("#searchFullName").val("");
    $("#searchEmail").val("");
    pageNumber = 0;
    loadData();
}

function toggleSortId() {
    if (sortDirection === "desc") {
        sortDirection = "asc";
        $("#sortIcon")
            .removeClass("glyphicon-sort-by-attributes-alt")
            .addClass("glyphicon-sort-by-attributes");
    } else {
        sortDirection = "desc";
        $("#sortIcon")
            .removeClass("glyphicon-sort-by-attributes")
            .addClass("glyphicon-sort-by-attributes-alt");
    }
    pageNumber = 0;
    loadData();
}

function renderPagination(totalPages) {
    var pagingHtml = "";

    if (!totalPages || totalPages < 1) {
        $("#pagingId").empty();
        return;
    }

    var prevDisabled = pageNumber === 0 ? "disabled" : "";
    pagingHtml += `<li class="${prevDisabled}">
        <a href="#" onclick="changePage(${pageNumber - 1}); return false;">&laquo;</a>
    </li>`;

    for (let i = 0; i < totalPages; i++) {
        var activeClass = i === pageNumber ? "active" : "";
        pagingHtml += `<li class="${activeClass}">
            <a href="#" onclick="changePage(${i}); return false;">${i + 1}</a>
        </li>`;
    }

    var nextDisabled = pageNumber >= totalPages - 1 ? "disabled" : "";
    pagingHtml += `<li class="${nextDisabled}">
        <a href="#" onclick="changePage(${pageNumber + 1}); return false;">&raquo;</a>
    </li>`;

    // Cập nhật DOM
    $("#pagingId").empty().append(pagingHtml);
}

function changePage(i) {
    pageNumber = i;
    loadData();
}

$(document).on("change", "#pageSizeSelect", function () {
    pageSize = parseInt($(this).val());
    pageNumber = 0;
    loadData();
});

function onDelete(idDelete) {
    if (confirm("Bạn có chắc chắn muốn xóa thành viên này?")) {
        $.ajax({
            type: "DELETE",
            url: baseUrl + "/" + idDelete,
            beforeSend: function (xhr) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            },
            success: function () {
                alert("Xóa thành công!");
                loadData();
            },
            error: function (xhr) {
                if (xhr.status === 401 || xhr.status === 403) {
                    alert("Phiên đăng nhập đã hết hạn!");
                    localStorage.removeItem("loginInfor");
                    window.location.href = "./login.html";
                    return;
                }
                let msg = "Xóa thất bại!";
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    msg = xhr.responseJSON.message;
                }
                alert(msg);
            },
        });
    }
}

// Xử lý Thêm mới / Cập nhật User
$("#submit").click(function () {
    clearBackendError();

    var userData = {
        username: $("#inputUsername").val(),
        fullName: $("#inputFullName").val(),
        email: $("#inputEmail").val(),
        role: "MEMBER",
    };

    if (v_idUpdate <= 0) {
        userData.password = $("#inputPassword").val();
    } else {
        var pwd = $("#inputPassword").val();
        if (pwd) {
            userData.password = pwd;
        }
    }

    var ajaxType = v_idUpdate <= 0 ? "POST" : "PUT";
    var ajaxUrl = v_idUpdate <= 0 ? baseUrl : baseUrl + "/" + v_idUpdate;

    $.ajax({
        type: ajaxType,
        url: ajaxUrl,
        data: JSON.stringify(userData),
        contentType: "application/json; charset=utf-8",
        beforeSend: function (xhr) {
            xhr.setRequestHeader("Authorization", `Bearer ${loginInfor.token}`);
        },
        success: function (response) {
            alert(
                v_idUpdate <= 0
                    ? "Thêm thành viên thành công!"
                    : "Cập nhật thành công!",
            );
            loadData();
            v_idUpdate = -1;
            hideAndResetModal();
        },
        error: function (xhr) {
            if (xhr.status === 200 || xhr.status === 201) {
                alert(
                    v_idUpdate <= 0
                        ? "Thêm thành viên thành công!"
                        : "Cập nhật thành công!",
                );
                loadData();
                v_idUpdate = -1;
                hideAndResetModal();
                return;
            }

            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
                return;
            }
            showBackendError(xhr);
        },
    });
});

function onHandleEdit(idUpdate) {
    clearBackendError();
    $("#modal-id").modal("show");

    $.ajax({
        type: "GET",
        url: baseUrl + "/" + idUpdate,
        dataType: "JSON",
        beforeSend: function (xhr) {
            xhr.setRequestHeader("Authorization", `Bearer ${loginInfor.token}`);
        },
        success: function (response) {
            $(".modal-title").text("Cập nhật thông tin Thành viên");
            $("#inputUsername").val(response.username);
            $("#inputFullName").val(response.fullName);
            $("#inputEmail").val(response.email);
            $("#inputPassword").val("");
            $("#inputPassword").attr(
                "placeholder",
                "Để trống nếu không muốn đổi mật khẩu",
            );
            v_idUpdate = idUpdate;
        },
        error: function () {
            alert("Lấy thông tin thất bại!");
        },
    });
}

function showBackendError(error) {
    let errorMessage = "Đã xảy ra lỗi hệ thống!";
    if (error.responseJSON) {
        if (error.responseJSON.message) {
            errorMessage = error.responseJSON.message;
        } else if (
            error.responseJSON.errors &&
            error.responseJSON.errors.length > 0
        ) {
            errorMessage = error.responseJSON.errors
                .map((e) => e.defaultMessage || e.message)
                .join("<br>");
        } else if (
            error.responseJSON.fieldErrors &&
            error.responseJSON.fieldErrors.length > 0
        ) {
            errorMessage = error.responseJSON.fieldErrors
                .map((f) => f.defaultMessage)
                .join("<br>");
        } else {
            errorMessage = JSON.stringify(error.responseJSON);
        }
    } else if (error.responseText) {
        errorMessage = error.responseText;
    }
    $("#backendErrorAlert")
        .html("<strong>Lỗi:</strong> " + errorMessage)
        .show();
}

function clearBackendError() {
    $("#backendErrorAlert").hide().empty();
}

function resetForm() {
    $(".modal-title").text("Thêm mới Thành viên");
    v_idUpdate = -1;
    $("#inputUsername, #inputPassword, #inputFullName, #inputEmail").val("");
    $("#inputPassword").attr("placeholder", "Nhập mật khẩu...");
    clearBackendError();
}

function hideAndResetModal() {
    resetForm();
    clearBackendError();
    $("#modal-id").modal("hide");
}

$("#modal-id").on("hidden.bs.modal", function () {
    clearBackendError();
});

function logout() {
    if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
        localStorage.removeItem("loginInfor");
        window.location.href = "./login.html";
    }
}
