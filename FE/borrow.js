var baseUrl = "http://localhost:8085/api/v1/borrow_records";
var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};

var currentPage = 0;
var pageSize = 10;
var sortDirection = "desc";

// -------------------------------------------------------------
// 1. ĐỊNH NGHĨA ENUM VÀ RENDER DYNAMIC LÊN BỘ LỌC
// -------------------------------------------------------------
const BORROW_STATUS_MAP = {
    APPROVED: "Đã duyệt (Chờ lấy sách)",
    BORROWING: "Đang mượn",
    RETURNED: "Đã trả",
};

const DETAIL_STATUS_MAP = {
    APPROVED: "APPROVED",
    BORROWED: "BORROWED",
    RETURNED: "RETURNED",
    LOST: "LOST",
    CANCELLED: "CANCELLED",
};

function renderSearchStatusOptions() {
    let $select = $("#searchStatus");
    if ($select.length === 0) return;

    // Reset về mặc định
    $select.html('<option value="">-- Tất cả trạng thái --</option>');
    // Duyệt qua tất cả các enum trong BorrowStatus để tạo <option>
    Object.keys(BORROW_STATUS_MAP).forEach((key) => {
        $select.append(
            `<option value="${key}">${BORROW_STATUS_MAP[key]}</option>`,
        );
    });
    $select.append('<option value="OVERDUE">Quá hạn</option>');
}

$(document).ready(function () {
    if (!loginInfor || !loginInfor.token) {
        window.location.href = "./login.html";
        return;
    }

    if (loginInfor.username) {
        $("#welcomeUser").html(
            '<span class="glyphicon glyphicon-user"></span> ' +
                loginInfor.username,
        );
    }

    // Render danh sách trạng thái tìm kiếm từ Enum BorrowStatus
    renderSearchStatusOptions();

    // Tải danh sách bảng chính và cập nhật badge
    loadBorrowRecords(0);
});

$(document).on("change", "#pageSizeSelect", function () {
    pageSize = parseInt($(this).val());
    currentPage = 0;
    loadBorrowRecords(0);
});

// -------------------------------------------------------------
// 2. HÀM HỖ TRỢ KIỂM TRA QUÁ HẠN VÀ RENDER BADGE
// -------------------------------------------------------------
function checkIsOverdue(record) {
    let detailsList =
        record.details || record.books || record.borrowRecordDetails || [];
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < detailsList.length; i++) {
        let item = detailsList[i];
        let itemStatus = (item.status || "").toUpperCase();
        if (itemStatus === "BORROWED" && item.dueDate) {
            let due = new Date(item.dueDate);
            due.setHours(0, 0, 0, 0);
            if (due < today) {
                return true;
            }
        }
    }
    return false;
}

function getStatusBadge(record) {
    let rawStatus = (record.status || "").toUpperCase();
    let isOverdue = checkIsOverdue(record);

    const badgeStyle =
        "padding: 6px 12px; border-radius: 6px; font-weight: 500; font-size: 12px; display: inline-block;";

    if (rawStatus === "BORROWING" && isOverdue) {
        return `<span class="label" style="${badgeStyle} background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;">Quá hạn</span>`;
    }

    switch (rawStatus) {
        case "APPROVED":
            return `<span class="label" style="${badgeStyle} background-color: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0;">Đã duyệt</span>`;
        case "BORROWING":
            return `<span class="label" style="${badgeStyle} background-color: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe;">Đang mượn</span>`;
        case "RETURNED":
            return `<span class="label" style="${badgeStyle} background-color: #f8fafc; color: #475569; border: 1px solid #e2e8f0;">Đã trả</span>`;
        case "CANCELLED":
            return `<span class="label" style="${badgeStyle} background-color: #f1f5f9; color: #64748b; border: 1px solid #cbd5e1;">Đã hủy</span>`;
        case "REJECTED":
            return `<span class="label" style="${badgeStyle} background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;">Từ chối</span>`;
        case "PENDING":
            return `<span class="label" style="${badgeStyle} background-color: #fefce8; color: #ca8a04; border: 1px solid #fef08a;">Chờ duyệt</span>`;
        default:
            return `<span class="label" style="${badgeStyle} background-color: #f8fafc; color: #475569; border: 1px solid #e2e8f0;">${rawStatus || "KHÔNG RÕ"}</span>`;
    }
}

// -------------------------------------------------------------
// 3. TẢI DANH SÁCH BẢNG CHÍNH (LOẠI BỎ PENDING & REJECTED KHI KHÔNG LỌC)
// -------------------------------------------------------------
function loadBorrowRecords(page) {
    currentPage = page !== undefined ? page : 0;

    let username = $("#searchUsername").val()
        ? $("#searchUsername").val().trim()
        : "";
    let status = $("#searchStatus").val() ? $("#searchStatus").val() : "";

    // Nếu chọn OVERDUE, gửi lên BE lọc theo BORROWING
    let requestStatus = status === "OVERDUE" ? "BORROWING" : status;

    let url = `${baseUrl}?page=${currentPage}&size=${pageSize}&sort=id,${sortDirection}`;
    if (username) url += `&username=${encodeURIComponent(username)}`;
    if (requestStatus) {
        url += `&status=${requestStatus}`;
    }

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
            var rawRecords =
                response.content !== undefined ? response.content : response;
            var totalPages =
                response.totalPages !== undefined ? response.totalPages : 1;

            // BƯỚC LỌC 1: Luôn luôn ẩn PENDING và REJECTED khỏi bảng chính
            var processedRecords = rawRecords.filter(function (r) {
                let st = (r.status || "").toUpperCase();
                return st !== "PENDING" && st !== "REJECTED";
            });

            // BƯỚC LỌC 2: Nếu người dùng chọn lọc "Quá hạn"
            if (status === "OVERDUE") {
                processedRecords = processedRecords.filter(function (r) {
                    let st = (r.status || "").toUpperCase();
                    return st === "BORROWING" && checkIsOverdue(r);
                });
            }

            var html = "";
            if (!processedRecords || processedRecords.length === 0) {
                html =
                    "<tr><td colspan='6' class='text-muted' style='padding: 30px;'>Không tìm thấy phiếu mượn nào</td></tr>";
            } else {
                processedRecords.forEach((r) => {
                    let totalBooks = r.details
                        ? r.details.length
                        : r.books
                          ? r.books.length
                          : 0;

                    let statusBadgeHtml = getStatusBadge(r);
                    let rawStatus = (r.status || "").toUpperCase();

                    let confirmPickupBtnHtml = "";
                    if (rawStatus === "APPROVED") {
                        confirmPickupBtnHtml = `
                            <button class="btn btn-xs" onclick="confirmPickup(${r.id})" 
                                style="background-color: #16a34a; color: #ffffff; border: none; padding: 6px 12px; border-radius: 6px; font-weight: 500;"
                                title="Xác nhận độc giả đã đến nhận sách">
                                <span class="glyphicon glyphicon-check"></span> Nhận sách
                            </button>`;
                    }

                    html += `<tr>
                        <td><strong style="color: #475569;">#${r.id}</strong></td>
                        <td class="text-center"><strong style="color: #1e293b;">${r.userUsername || r.username || "N/A"}</strong></td>
                        <td><span class="badge" style="background-color: #f1f5f9; color: #334155; font-weight: 600; padding: 6px 10px; border-radius: 6px;">${totalBooks} cuốn</span></td>
                        <td style="color: #64748b;">${r.borrowDate || r.createdDate || "N/A"}</td>
                        <td>${statusBadgeHtml}</td>
                        <td>
                            <div style="display: flex; gap: 6px; justify-content: center;">
                                ${confirmPickupBtnHtml}
                                <button class="btn btn-xs" onclick="openDetailModal(${r.id})" 
                                    style="background-color: #2563eb; color: #ffffff; border: none; padding: 6px 12px; border-radius: 6px; font-weight: 500;">
                                    <span class="glyphicon glyphicon-eye-open"></span> Chi tiết
                                </button>
                                <button class="btn btn-xs" onclick="deleteBorrowRecord(${r.id})" 
                                    style="background-color: #ef4444; color: #ffffff; border: none; padding: 6px 12px; border-radius: 6px; font-weight: 500;">
                                    <span class="glyphicon glyphicon-trash"></span> Xóa
                                </button>
                            </div>
                        </td>
                    </tr>`;
                });
            }
            $("#tableBorrowBody").html(html);
            renderPagination(totalPages);
            updatePendingBadge();
        },
        error: function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                alert("Phiên đăng nhập đã hết hạn!");
                localStorage.removeItem("loginInfor");
                window.location.href = "./login.html";
            } else {
                alert("Lỗi khi tải danh sách phiếu mượn!");
            }
        },
    });
}
// -------------------------------------------------------------
// 4. HÀM XÁC NHẬN ĐỘC GIẢ ĐÃ ĐẾN NHẬN SÁCH (APPROVED -> BORROWING)
// -------------------------------------------------------------
function confirmPickup(borrowId) {
    if (
        !confirm(`Xác nhận độc giả đã nhận sách cho phiếu mượn #${borrowId}?`)
    ) {
        return;
    }

    $.ajax({
        type: "PUT",
        url: `${baseUrl}/${borrowId}/confirm-pickup`,
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function (res) {
            alert(
                res ||
                    "Xác nhận nhận sách thành công! Phiếu đã chuyển sang trạng thái Đang mượn.",
            );
            loadBorrowRecords(currentPage);
        },
        error: function (xhr) {
            let msg = "Không thể xác nhận nhận sách!";
            if (xhr.responseText) {
                try {
                    let errObj = JSON.parse(xhr.responseText);
                    if (errObj.message) msg = errObj.message;
                } catch (e) {
                    msg = xhr.responseText;
                }
            }
            alert(msg);
        },
    });
}

// -------------------------------------------------------------
// 5. GIỎ HÀNG CHỜ DUYỆT (PENDING)
// -------------------------------------------------------------
function updatePendingBadge() {
    $.ajax({
        type: "GET",
        url: `${baseUrl}?status=PENDING&size=100`,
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
            let records =
                response.content !== undefined ? response.content : response;
            let count = Array.isArray(records) ? records.length : 0;
            $("#pendingBadgeCount").text(count);
        },
    });
}

function openPendingApprovalModal() {
    $("#pendingListContainer").html(
        '<div class="text-center" style="padding: 40px;"><span class="glyphicon glyphicon-refresh spinning"></span> Đang tải danh sách phiếu chờ duyệt...</div>',
    );
    $("#pendingApprovalModal").modal("show");

    $.ajax({
        type: "GET",
        url: `${baseUrl}?status=PENDING&size=100&sort=id,desc`,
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
            let records =
                response.content !== undefined ? response.content : response;
            renderPendingList(records);
        },
        error: function () {
            $("#pendingListContainer").html(
                '<div class="alert alert-danger" style="border-radius: 8px;">Không thể tải danh sách phiếu chờ duyệt!</div>',
            );
        },
    });
}

function renderPendingList(records) {
    if (!records || records.length === 0) {
        $("#pendingListContainer").html(`
            <div class="text-center text-muted" style="padding: 40px 0;">
                <span class="glyphicon glyphicon-ok-circle" style="font-size: 48px; color: #10b981;"></span>
                <h4 style="margin-top: 15px; font-weight: 600; color: #334155;">Hiện tại không có phiếu mượn nào chờ duyệt!</h4>
            </div>
        `);
        return;
    }

    let html = "";
    records.forEach((rec) => {
        let booksList =
            rec.details || rec.books || rec.borrowRecordDetails || [];

        let booksTableRows = "";
        if (booksList.length > 0) {
            booksList.forEach((item) => {
                let b = item.book ? item.book : item;
                booksTableRows += `
                    <tr>
                        <td style="width: 80px; color: #64748b;">#${b.id || b.bookId || "N/A"}</td>
                        <td style="color: #64748b;">${b.bookIsbn || "N/A"}</td>
                        <td class="text-left"><strong style="color: #1e293b;">${b.title || b.bookTitle || "Không rõ tên"}</strong></td>
                        <td class="text-left" style="color: #64748b;">${b.author || b.bookAuthor || "N/A"}</td>
                    </tr>
                `;
            });
        } else {
            booksTableRows = `<tr><td colspan="4" class="text-muted">Không tìm thấy danh sách sách.</td></tr>`;
        }

        html += `
            <div class="panel panel-default" id="pending-card-${rec.id}" style="border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); overflow: hidden;">
                <div class="panel-heading" style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0; padding: 12px 16px;">
                    <div class="row" style="display: flex; align-items: center;">
                        <div class="col-md-7">
                            <h4 style="margin: 0; color: #0f172a; font-weight: 600; font-size: 14px;">
                                Yêu cầu mượn #${rec.id} — Người mượn: <span style="color: #2563eb;">${rec.userUsername || rec.username || "N/A"}</span>
                            </h4>
                            <small style="color: #94a3b8; font-size: 12px;">Thời gian tạo: ${rec.borrowDate || rec.createdDate || "N/A"}</small>
                        </div>
                        <div class="col-md-5 text-right" style="display: flex; justify-content: flex-end; gap: 8px;">
                            <button type="button" class="btn btn-sm" onclick="approveFromModal(${rec.id})" 
                                style="background-color: #2563eb; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; padding: 6px 14px;">
                                <span class="glyphicon glyphicon-ok"></span> Duyệt
                            </button>
                            <button type="button" class="btn btn-sm" onclick="rejectFromModal(${rec.id})" 
                                style="background-color: #f87171; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; padding: 6px 14px;">
                                <span class="glyphicon glyphicon-remove"></span> Từ chối
                            </button>
                        </div>
                    </div>
                </div>
                <div class="panel-body" style="padding: 16px; background-color: #ffffff;">
                    <strong style="display: block; margin-bottom: 8px; color: #475569; font-size: 13px;">Danh sách sách yêu cầu (${booksList.length} cuốn):</strong>
                    <table class="table table-bordered table-condensed text-center" style="margin-bottom: 0; border-radius: 6px; overflow: hidden;">
                        <thead>
                            <tr style="background-color: #f1f5f9;">
                                <th class="text-center" style="font-size: 12px; color: #475569;">ID</th>
                                <th class="text-center" style="font-size: 12px; color: #475569;">ISBN</th>
                                <th class="text-left" style="font-size: 12px; color: #475569;">Tên sách</th>
                                <th class="text-left" style="font-size: 12px; color: #475569;">Tác giả</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${booksTableRows}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    });

    $("#pendingListContainer").html(html);
}

function approveFromModal(borrowId) {
    if (!confirm(`Xác nhận ĐỒNG Ý duyệt phiếu mượn #${borrowId}?`)) return;

    $.ajax({
        type: "PUT",
        url: `${baseUrl}/${borrowId}/approve`,
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function (res) {
            alert(res || "Đã duyệt phiếu mượn thành công!");
            $(`#pending-card-${borrowId}`).fadeOut(300, function () {
                $(this).remove();
                if ($("#pendingListContainer .panel").length === 0) {
                    renderPendingList([]);
                }
            });
            loadBorrowRecords(currentPage);
        },
        error: function (xhr) {
            alert(xhr.responseText || "Duyệt phiếu mượn thất bại!");
        },
    });
}

function rejectFromModal(borrowId) {
    if (!confirm(`Xác nhận TỪ CHỐI phiếu mượn #${borrowId}?`)) return;

    $.ajax({
        type: "PUT",
        url: `${baseUrl}/${borrowId}/reject`,
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function (res) {
            alert(res || "Đã từ chối phiếu mượn thành công!");
            $(`#pending-card-${borrowId}`).fadeOut(300, function () {
                $(this).remove();
                if ($("#pendingListContainer .panel").length === 0) {
                    renderPendingList([]);
                }
            });
            loadBorrowRecords(currentPage);
        },
        error: function (xhr) {
            alert(xhr.responseText || "Từ chối phiếu mượn thất bại!");
        },
    });
}

// -------------------------------------------------------------
// 6. TẠO PHIẾU MƯỢN MỚI
// -------------------------------------------------------------
function onOpenAddModal() {
    $("#createErrorAlert").hide();
    $("#createBorrowForm")[0].reset();
    $("#createBooksBody").empty();
    addBookRowToCreateForm();
    $("#borrowCreateModal").modal("show");
}

function addBookRowToCreateForm() {
    let rowId = Date.now();
    let rowHtml = `
        <tr id="row_${rowId}">
            <td>
                <input type="number" class="form-control input-sm create-book-id" placeholder="Nhập ID sách..." required style="border-radius: 6px;">
            </td>
            <td class="text-center">
                <button type="button" class="btn btn-xs" onclick="removeBookRow('${rowId}')" 
                    style="background-color: #ef4444; color: #fff; border: none; padding: 6px 10px; border-radius: 6px;">
                    <span class="glyphicon glyphicon-trash"></span>
                </button>
            </td>
        </tr>
    `;
    $("#createBooksBody").append(rowHtml);
}

function removeBookRow(rowId) {
    if ($("#createBooksBody tr").length <= 1) {
        alert("Phải chọn ít nhất 1 cuốn sách!");
        return;
    }
    $(`#row_${rowId}`).remove();
}

function submitCreateBorrowRecord() {
    $("#createErrorAlert").hide();

    let usernameVal = $("#createUsername").val()
        ? $("#createUsername").val().trim()
        : "";
    if (!usernameVal) {
        $("#createErrorAlert")
            .html("<strong>Lỗi:</strong> Username không được để trống!")
            .show();
        return;
    }

    let bookIdsArray = [];
    let isValid = true;

    $("#createBooksBody .create-book-id").each(function () {
        let val = $(this).val();
        if (!val) {
            isValid = false;
            return false;
        }
        bookIdsArray.push(parseInt(val));
    });

    if (!isValid || bookIdsArray.length === 0) {
        $("#createErrorAlert")
            .html("<strong>Lỗi:</strong> Vui lòng nhập đầy đủ ID sách!")
            .show();
        return;
    }

    var createFormPayload = {
        username: usernameVal,
        bookIds: bookIdsArray,
    };

    $.ajax({
        type: "POST",
        url: baseUrl,
        contentType: "application/json",
        data: JSON.stringify(createFormPayload),
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function () {
            alert("Tạo phiếu mượn mới thành công!");
            $("#borrowCreateModal").modal("hide");
            loadBorrowRecords(0);
        },
        error: function (error) {
            showBackendError(error, "#createErrorAlert");
        },
    });
}

// -------------------------------------------------------------
// 7. CHI TIẾT SÁCH (DETAILSTATUS DYNAMIC OPTIONS)
// -------------------------------------------------------------
function openDetailModal(borrowId) {
    $("#detailErrorAlert").hide();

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
            $("#modalBorrowUser").text(
                record.userUsername || record.username || "N/A",
            );

            var detailHtml = "";
            let detailsList =
                record.details ||
                record.books ||
                record.borrowRecordDetails ||
                [];

            if (detailsList && detailsList.length > 0) {
                detailsList.forEach((detail) => {
                    let b = detail.book ? detail.book : detail;
                    let borrowDateVal =
                        record.borrowDate || record.createdDate || "N/A";
                    let dueDateVal = detail.dueDate || "";
                    let returnDateVal = detail.returnDate || "Chưa trả";

                    let dueDateInput = `<input type="date" class="form-control input-sm" id="dueDate_${b.id || detail.bookId}" value="${dueDateVal}" style="border-radius: 6px;">`;
                    let returnDateDisplay = `<input type="text" class="form-control input-sm" value="${returnDateVal}" disabled readonly style="border-radius: 6px; background-color: #f8fafc;">`;

                    // Dynamic Render các option trong DetailStatus
                    let currentStatus = (detail.status || "").toUpperCase();
                    let detailOptionsHtml = Object.keys(DETAIL_STATUS_MAP)
                        .map(
                            (st) =>
                                `<option value="${st}" ${currentStatus === st ? "selected" : ""}>${DETAIL_STATUS_MAP[st]}</option>`,
                        )
                        .join("");

                    let selectHtml = `
                        <select class="form-control input-sm" id="status_${b.id || detail.bookId}" style="border-radius: 6px;">
                            ${detailOptionsHtml}
                        </select>
                    `;
                    let saveBtn = `<button class="btn btn-xs" style="width: 100%; background-color: #2563eb; color: #fff; border: none; border-radius: 6px; padding: 6px; font-weight: 500;" onclick="updateDetailStatus(${record.id}, ${b.id || detail.bookId})">Lưu</button>`;

                    detailHtml += `<tr>
                        <td class="text-left"><strong style="color: #1e293b;">${b.title || detail.bookTitle || "N/A"}</strong></td>
                        <td style="color: #64748b;">${borrowDateVal}</td>
                        <td style="width: 130px;">${dueDateInput}</td>
                        <td style="width: 130px;">${returnDateDisplay}</td>
                        <td style="width: 150px;">${selectHtml}</td>
                        <td style="width: 80px;">${saveBtn}</td>
                    </tr>`;
                });
            } else {
                detailHtml =
                    "<tr><td colspan='6' class='text-center text-muted'>Không có dữ liệu chi tiết</td></tr>";
            }

            $("#tableDetailBody").html(detailHtml);
            $("#borrowDetailModal").modal("show");
        },
        error: function (error) {
            showBackendError(error, "#detailErrorAlert");
        },
    });
}

function updateDetailStatus(borrowId, bookId) {
    $("#detailErrorAlert").hide();

    let selectedStatus = $(`#status_${bookId}`).val();
    let selectedDueDate = $(`#dueDate_${bookId}`).val();

    var updateForm = {
        bookId: bookId,
        status: selectedStatus,
        dueDate: selectedDueDate || null,
    };

    $.ajax({
        type: "PUT",
        url: `${baseUrl}/${borrowId}`,
        contentType: "application/json",
        data: JSON.stringify(updateForm),
        beforeSend: function (xhr) {
            if (loginInfor && loginInfor.token) {
                xhr.setRequestHeader(
                    "Authorization",
                    `Bearer ${loginInfor.token}`,
                );
            }
        },
        success: function () {
            alert("Cập nhật thành công!");
            openDetailModal(borrowId);
            loadBorrowRecords(currentPage);
        },
        error: function (error) {
            showBackendError(error, "#detailErrorAlert");
        },
    });
}

// -------------------------------------------------------------
// 8. BỘ LỌC, PHÂN TRANG VÀ TIỆN ÍCH
// -------------------------------------------------------------
function deleteBorrowRecord(borrowId) {
    if (
        confirm(
            `Bạn có chắc chắn muốn xóa phiếu mượn mã #${borrowId} này không?`,
        )
    ) {
        $.ajax({
            type: "DELETE",
            url: `${baseUrl}/${borrowId}`,
            beforeSend: function (xhr) {
                if (loginInfor && loginInfor.token) {
                    xhr.setRequestHeader(
                        "Authorization",
                        `Bearer ${loginInfor.token}`,
                    );
                }
            },
            success: function () {
                alert("Xóa phiếu mượn thành công!");
                loadBorrowRecords(currentPage);
            },
            error: function (xhr) {
                alert(xhr.responseText || "Xóa phiếu mượn thất bại!");
            },
        });
    }
}

function toggleSortId() {
    sortDirection = sortDirection === "desc" ? "asc" : "desc";
    if (sortDirection === "asc") {
        $("#sortIcon")
            .removeClass("glyphicon-sort-by-attributes-alt")
            .addClass("glyphicon-sort-by-attributes");
    } else {
        $("#sortIcon")
            .removeClass("glyphicon-sort-by-attributes")
            .addClass("glyphicon-sort-by-attributes-alt");
    }
    currentPage = 0;
    loadBorrowRecords(0);
}

function searchBorrowRecords() {
    currentPage = 0;
    loadBorrowRecords(0);
}

function resetSearch() {
    $("#searchUsername").val("");
    $("#searchStatus").val("");
    currentPage = 0;
    loadBorrowRecords(0);
}

function changePage(i) {
    currentPage = i;
    loadBorrowRecords(currentPage);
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

    $("#pagingId").empty().append(pagingHtml);
}

function showBackendError(error, alertTargetId) {
    let target = alertTargetId || "#detailErrorAlert";
    let errorMessage = "Đã xảy ra lỗi hệ thống!";

    if (error.responseJSON && error.responseJSON.message) {
        errorMessage = error.responseJSON.message;
    } else if (error.responseText) {
        errorMessage = error.responseText;
    }

    $(target)
        .html("<strong>Lỗi:</strong> " + errorMessage)
        .show();
}

function logout() {
    if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
        localStorage.removeItem("loginInfor");
        window.location.href = "./login.html";
    }
}
