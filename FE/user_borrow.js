var baseUrl = "http://localhost:8085/api/v1/borrow_records";
var getListUrl = "http://localhost:8085/api/v1/borrow_records/user-request";

var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};

var currentPage = 0;
var pageSize = 10;
var sortDirection = "desc";

// Map trạng thái chi tiết sách
const DETAIL_STATUS_MAP = {
    PENDING: "Đang xử lý",
    APPROVED: "Đã duyệt",
    BORROWED: "Đang mượn",
    RETURNED: "Đã trả",
    LOST: "Đã mất",
    CANCELLED: "Đã hủy",
};

$(document).ready(function () {
    if (!loginInfor || !loginInfor.token) {
        window.location.href = "./login.html";
        return;
    }

    $("#navUserName").text(
        loginInfor.fullName || loginInfor.username || "Người dùng",
    );
    $("#navUserEmail").text(loginInfor.email || "");

    if (loginInfor.avatarUrl) {
        var avatarPath = "./img_user/" + loginInfor.avatarUrl;
        $(".avatar-circle").html(
            `<img src="${avatarPath}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" />`,
        );
    }
    loadUserBorrowRecords(0);

    $(document).on("change", "#pageSizeSelect", function () {
        pageSize = parseInt($(this).val());
        currentPage = 0;
        loadUserBorrowRecords(0);
    });

    $("#userMenuToggle").on("click", function (e) {
        e.stopPropagation();
        $("#profileDropdown").toggleClass("show");
    });

    $(document).on("click", function (e) {
        if (!$(e.target).closest(".user-profile-wrapper").length) {
            $("#profileDropdown").removeClass("show");
        }
    });

    $("#btnLogout, #btnSidebarLogout").on("click", function (e) {
        e.preventDefault();
        logout();
    });
});

function checkIsOverdue(record) {
    let detailsList = record.details || record.books || [];
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < detailsList.length; i++) {
        let item = detailsList[i];
        let itemStatus = (item.status || "").toString().trim().toUpperCase();
        if (itemStatus === "BORROWED" && item.dueDate) {
            let due = new Date(item.dueDate);
            due.setHours(0, 0, 0, 0);
            if (due < today) return true;
        }
    }
    return false;
}

function getStatusBadge(record) {
    let rawStatus = (record.status || record.borrowStatus || "")
        .toString()
        .trim()
        .toUpperCase();
    let isOverdue = checkIsOverdue(record);

    const badgeStyle =
        "padding: 6px 12px; border-radius: 20px; font-weight: 600; font-size: 12px; display: inline-block;";

    if (rawStatus === "BORROWING" && isOverdue) {
        return `<span style="${badgeStyle} background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;">Quá hạn</span>`;
    }

    switch (rawStatus) {
        case "APPROVED":
            return `<span style="${badgeStyle} background-color: #dcfce7; color: #15803d; border: 1px solid #86efac;">Đã duyệt</span>`;
        case "BORROWING":
            return `<span style="${badgeStyle} background-color: #dbeafe; color: #1e40af; border: 1px solid #93c5fd;">Đang mượn</span>`;
        case "RETURNED":
            return `<span style="${badgeStyle} background-color: #f1f5f9; color: #475569; border: 1px solid #cbd5e1;">Đã trả</span>`;
        case "CANCELLED":
            return `<span style="${badgeStyle} background-color: #f1f5f9; color: #64748b; border: 1px solid #cbd5e1;">Đã hủy</span>`;
        case "REJECTED":
            return `<span style="${badgeStyle} background-color: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;">Từ chối</span>`;
        case "PENDING":
            return `<span style="${badgeStyle} background-color: #fef3c7; color: #92400e; border: 1px solid #fde68a;">Đang chờ duyệt</span>`;
        default:
            return `<span style="${badgeStyle} background-color: #f1f5f9; color: #334155;">${rawStatus || "KHÔNG RÕ"}</span>`;
    }
}

// Gọi API lấy danh sách
function loadUserBorrowRecords(page) {
    currentPage = page !== undefined ? page : 0;

    let url = `${getListUrl}?username=${encodeURIComponent(loginInfor.username)}&page=${currentPage}&size=${pageSize}&sort=id,${sortDirection}`;

    $.ajax({
        type: "GET",
        url: url,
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
            var records =
                response.content !== undefined ? response.content : response;
            var totalPages =
                response.totalPages !== undefined ? response.totalPages : 1;

            var html = "";
            if (!records || records.length === 0) {
                html =
                    "<tr><td colspan='6' style='padding: 30px; text-align: center; color: #64748b;'>Bạn chưa có phiếu mượn nào.</td></tr>";
            } else {
                records.forEach((r) => {
                    let totalBooks = r.details
                        ? r.details.length
                        : r.books
                          ? r.books.length
                          : 0;
                    let statusBadgeHtml = getStatusBadge(r);
                    let rawStatus = (r.status || "")
                        .toString()
                        .trim()
                        .toUpperCase();

                    let cancelBtnHtml = "-";
                    if (rawStatus === "PENDING") {
                        cancelBtnHtml = `
                            <button class="btn-cancel" onclick="cancelBorrowRecord(${r.id})">
                                <i class="fa-solid fa-xmark"></i> Hủy
                            </button>`;
                    }

                    html += `<tr>
                        <td><strong>#${r.id}</strong></td>
                        <td>${r.borrowDate || r.createdDate || "N/A"}</td>
                        <td><span style="background: #f1f5f9; color: #334155; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">${totalBooks} cuốn</span></td>
                        <td>${statusBadgeHtml}</td>
                        <td>
                            <button class="btn-detail" onclick="openDetailModal(${r.id})">
                                <i class="fa-regular fa-eye"></i> Xem chi tiết
                            </button>
                        </td>
                        <td>${cancelBtnHtml}</td>
                    </tr>`;
                });
            }

            $("#tableBorrowBody").html(html);
            renderPagination(totalPages);
        },
        error: function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
            } else {
                alert("Không thể tải danh sách phiếu mượn!");
            }
        },
    });
}

// PUT Hủy phiếu
function cancelBorrowRecord(borrowId) {
    if (!confirm(`Bạn có chắc chắn muốn hủy phiếu mượn #${borrowId}?`)) return;

    $.ajax({
        type: "PUT",
        url: `${baseUrl}/${borrowId}/cancel`,
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function () {
            alert("Đã hủy phiếu mượn thành công!");
            loadUserBorrowRecords(currentPage);
        },
        error: function (xhr) {
            alert(
                xhr.responseJSON?.message ||
                    xhr.responseText ||
                    "Không thể hủy phiếu mượn!",
            );
        },
    });
}

// GET Chi tiết
function openDetailModal(borrowId) {
    $.ajax({
        type: "GET",
        url: `${baseUrl}/${borrowId}`,
        dataType: "JSON",
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function (record) {
            $("#modalBorrowId").text(record.id);

            var detailHtml = "";
            let detailsList = record.details || record.books || [];

            if (detailsList && detailsList.length > 0) {
                detailsList.forEach((detail) => {
                    let b = detail.book ? detail.book : detail;
                    let dueDateVal = detail.dueDate || "Chưa cập nhật";
                    let returnDateVal = detail.returnDate || "Chưa trả";
                    let rawDetailStatus = (detail.status || "")
                        .toString()
                        .trim()
                        .toUpperCase();
                    let statusText =
                        DETAIL_STATUS_MAP[rawDetailStatus] || rawDetailStatus;

                    detailHtml += `<tr>
                        <td style="text-align: left;"><strong>${b.bookTitle || "N/A"}</strong></td>
                        <td>${dueDateVal}</td>
                        <td>${returnDateVal}</td>
                        <td><span style="font-weight: 600;">${statusText}</span></td>
                    </tr>`;
                });
            } else {
                detailHtml =
                    "<tr><td colspan='4' style='color: #64748b; text-align: center;'>Không có chi tiết sách nào</td></tr>";
            }

            $("#tableDetailBody").html(detailHtml);
            $("#detailModal").css("display", "flex");
        },
        error: function () {
            alert("Không thể lấy thông tin chi tiết phiếu mượn!");
        },
    });
}

function closeDetailModal() {
    $("#detailModal").css("display", "none");
}

function changePage(page) {
    currentPage = page;
    loadUserBorrowRecords(currentPage);
}

function renderPagination(totalPages) {
    var pagingHtml = "";

    if (!totalPages || totalPages < 1) {
        $("#pagingId").empty();
        return;
    }

    var prevDisabled = currentPage === 0 ? "disabled" : "";
    pagingHtml += `<li class="${prevDisabled}">
        <a href="#" onclick="changePage(${currentPage - 1}); return false;">&laquo;</a>
    </li>`;

    for (let i = 0; i < totalPages; i++) {
        var activeClass = i === currentPage ? "active" : "";
        pagingHtml += `<li class="${activeClass}">
            <a href="#" onclick="changePage(${i}); return false;">${i + 1}</a>
        </li>`;
    }

    var nextDisabled = currentPage >= totalPages - 1 ? "disabled" : "";
    pagingHtml += `<li class="${nextDisabled}">
        <a href="#" onclick="changePage(${currentPage + 1}); return false;">&raquo;</a>
    </li>`;

    $("#pagingId").html(pagingHtml);
}

function logout() {
    if (confirm("Xác nhận đăng xuất?")) {
        localStorage.removeItem("loginInfor");
        window.location.href = "./login.html";
    }
}
