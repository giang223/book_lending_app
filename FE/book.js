var books = [];
var v_idUpdate = -1;
var baseUrl = "http://localhost:8085/api/v1/books";
var baseAvt = ".\\img_book\\";
var pageNumber = 0;
var pageSize = 10;
var sortDirection = "desc";

var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};
var usernameDisplay = loginInfor.username;

if (usernameDisplay && usernameDisplay !== "Khách") {
    $("#welcomeUser").text(usernameDisplay);
} else {
    $("#welcomeUser").text("Xin chào Khách");
}

loadData();

function loadData() {
    var isbnSearch = $("#searchIsbn").val() || "";
    var authorSearch = $("#searchAuthor").val() || "";
    var titleSearch = $("#searchTitle").val() || "";

    var subUrl = `?isbn=${isbnSearch}&author=${authorSearch}&title=${titleSearch}&size=${pageSize}&sort=id,${sortDirection}&page=${pageNumber}`;

    $.ajax({
        type: "GET",
        url: baseUrl + subUrl,
        dataType: "JSON",
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function (response) {
            books = response.content;
            var tableContent = "";

            if (!books || books.length === 0) {
                tableContent =
                    "<tr><td colspan='8' class='text-muted' style='padding: 30px;'>Không tìm thấy dữ liệu sách phù hợp</td></tr>";
            } else {
                for (let i = 0; i < books.length; i++) {
                    var imgTag = "";
                    if (books[i].imageUrl && books[i].imageUrl.trim() !== "") {
                        imgTag = `<img src="${baseAvt + books[i].imageUrl}" class="book-img" alt="Bìa" onerror="this.onerror=null; this.src='${baseAvt}default.png';" style="width: 40px; height: 55px; object-fit: cover; border-radius: 4px;" />`;
                    } else {
                        imgTag = `<div style="width: 40px; height: 55px; background-color: #f1f5f9; border: 1px dashed #cbd5e1; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px;" title="Chưa có ảnh bìa">
                                    <i class="fa-regular fa-image" style="color: #94a3b8; font-size: 16px;"></i>
                                  </div>`;
                    }

                    var available = Number(books[i].availableCopies);
                    var availableBadgeClass =
                        available === 0
                            ? "badge-danger-custom"
                            : "badge-success-custom";

                    tableContent += "<tr>";
                    tableContent += "<td>#" + books[i].id + "</td>";
                    tableContent += "<td>" + imgTag + "</td>";
                    tableContent += "<td>" + books[i].isbn + "</td>";
                    tableContent +=
                        "<td class='text-left'>" + books[i].title + "</td>";
                    tableContent +=
                        "<td class='text-left'>" + books[i].author + "</td>";
                    tableContent +=
                        "<td><span class='custom-badge badge-info-custom'>" +
                        books[i].totalCopies +
                        " cuốn</span></td>";
                    tableContent +=
                        "<td><span class='custom-badge " +
                        availableBadgeClass +
                        "'>" +
                        available +
                        " cuốn</span></td>";
                    tableContent +=
                        "<td>" +
                        "<div class='action-buttons'>" +
                        "<button class='btn-action-edit' onclick='onHandleEdit(" +
                        books[i].id +
                        ")'>Chi tiết</button>" +
                        "<button class='btn-action-delete' onclick='onDelete(" +
                        books[i].id +
                        ")'><i class='fa-solid fa-trash-can'></i> Xóa</button>" +
                        "</div>" +
                        "</td>";
                    tableContent += "</tr>";
                }
            }

            $("#tableBody").empty().append(tableContent);
            renderPagination(response);
        },
        error: function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn hoặc không hợp lệ!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
            } else {
                alert("Lấy danh sách sách thất bại!");
            }
        },
    });
}

function toggleSortId() {
    if (sortDirection === "desc") {
        sortDirection = "asc";
        $("#sortIcon").removeClass("fa-sort-down").addClass("fa-sort-up");
    } else {
        sortDirection = "desc";
        $("#sortIcon").removeClass("fa-sort-up").addClass("fa-sort-down");
    }
    pageNumber = 0;
    loadData();
}

function resetSearch() {
    $("#searchIsbn").val("");
    $("#searchAuthor").val("");
    $("#searchTitle").val("");
    pageNumber = 0;
    loadData();
}

function renderPagination(response) {
    $("#pagingId").empty();

    $("#pagingId").append(
        `<li ${response.first ? 'class="disabled"' : ""}><a href="#" ${response.first ? 'aria-disabled="true"' : `onclick="changePage(${pageNumber - 1})"`}>&laquo;</a></li>`,
    );

    var totalPage = response.totalPages || 0;
    for (let i = 0; i < totalPage; i++) {
        if (i == pageNumber) {
            $("#pagingId").append(
                `<li class="active"><a href="#" style="background-color: var(--primary-blue); border-color: var(--primary-blue);">${i + 1}</a></li>`,
            );
        } else {
            $("#pagingId").append(
                `<li><a href="#" onclick="changePage(${i})">${i + 1}</a></li>`,
            );
        }
    }

    $("#pagingId").append(
        `<li ${response.last ? 'class="disabled"' : ""}><a href="#" ${response.last ? 'aria-disabled="true"' : `onclick="changePage(${pageNumber + 1})"`}>&raquo;</a></li>`,
    );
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
    if (confirm("Bạn có chắc chắn muốn xóa đầu sách này?")) {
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
                alert("Xóa sách thành công!");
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
                } else if (xhr.responseText) {
                    msg = xhr.responseText;
                }
                alert(msg);
            },
        });
    }
}

$("#submit").click(function () {
    clearBackendError();
    var file = $("#inputCover")[0].files[0];
    var formData = new FormData();

    formData.append("isbn", $("#inputIsbn").val());
    formData.append("title", $("#inputTitle").val());
    formData.append("author", $("#inputAuthor").val());
    formData.append("totalCopies", $("#inputTotalCopies").val());

    if (file) {
        formData.append("image", file);
    }

    var ajaxType = v_idUpdate <= 0 ? "POST" : "PUT";
    var ajaxUrl = v_idUpdate <= 0 ? baseUrl : baseUrl + "/" + v_idUpdate;

    $.ajax({
        type: ajaxType,
        url: ajaxUrl,
        data: formData,
        contentType: false,
        processData: false,
        beforeSend: function (xhr) {
            xhr.setRequestHeader("Authorization", `Bearer ${loginInfor.token}`);
        },
        success: function () {
            alert(
                v_idUpdate <= 0
                    ? "Thêm sách mới thành công!"
                    : "Cập nhật sách thành công!",
            );
            loadData();
            v_idUpdate = -1;
            hideAndResetModal();
        },
        error: function (error) {
            if (error.status === 401 || error.status === 403) {
                alert("Phiên đăng nhập đã hết hạn!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
                return;
            }
            showBackendError(error);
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
            $(".modal-title").text("Cập nhật thông tin Sách");
            $("#inputIsbn").val(response.isbn);
            $("#inputTitle").val(response.title);
            $("#inputAuthor").val(response.author);
            $("#inputTotalCopies").val(response.totalCopies);
            v_idUpdate = idUpdate;
        },
        error: function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
                return;
            }
            alert("Lấy thông tin sách thất bại!");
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
    $(".modal-title").text("Thêm mới Sách");
    v_idUpdate = -1;
    $("#inputCover, #inputIsbn, #inputTitle, #inputAuthor").val("");
    $("#inputTotalCopies").val(1);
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
