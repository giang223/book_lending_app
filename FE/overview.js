var apiBaseUrl = "http://localhost:8085/api/v1";
var loginInfor = JSON.parse(localStorage.getItem("loginInfor")) || {};

var currentSortOrder = "desc";
var currentTab = "USER";
var rawUserRankingData = [];

$(document).ready(function () {
    if (!loginInfor || !loginInfor.token) {
        window.location.href = "./login.html";
        return;
    }

    if (loginInfor.username) {
        $("#welcomeUser").text(`${loginInfor.username} (Admin)`);
    }

    loadOverviewCards();
    loadUserBorrowRanking();
});

// 1. TẢI SỐ LIỆU TỔNG QUAN
function loadOverviewCards() {
    let headers = { Authorization: `Bearer ${loginInfor.token}` };

    $.ajax({
        type: "GET",
        url: `${apiBaseUrl}/users?size=1`,
        headers: headers,
        success: function (res) {
            let totalUsers =
                res.totalElements !== undefined
                    ? res.totalElements
                    : Array.isArray(res)
                      ? res.length
                      : 0;
            $("#totalUsersCount").text(totalUsers);
        },
        error: function () {
            $("#totalUsersCount").text("0");
        },
    });

    $.ajax({
        type: "GET",
        url: `${apiBaseUrl}/books?size=1`,
        headers: headers,
        success: function (res) {
            let totalBooks =
                res.totalElements !== undefined
                    ? res.totalElements
                    : Array.isArray(res)
                      ? res.length
                      : 0;
            $("#totalBooksCount").text(totalBooks);
        },
        error: function () {
            $("#totalBooksCount").text("0");
        },
    });

    $.ajax({
        type: "GET",
        url: `${apiBaseUrl}/borrow_records?size=1000`,
        headers: headers,
        success: function (res) {
            let records = res.content !== undefined ? res.content : res;
            if (Array.isArray(records)) {
                let activeCount = 0;
                records.forEach((r) => {
                    let st = (r.status || "").toUpperCase();
                    if (st === "PENDING" || st === "BORROWING") activeCount++;
                });
                $("#activeBorrowsCount").text(activeCount);
            }
        },
        error: function () {
            $("#activeBorrowsCount").text("0");
        },
    });
}

// 2. LẤY DỮ LIỆU VÀ TRÍCH XUẤT ID, FULLNAME
function loadUserBorrowRanking() {
    $.ajax({
        type: "GET",
        url: `${apiBaseUrl}/borrow_records?size=1000`,
        headers: { Authorization: `Bearer ${loginInfor.token}` },
        success: function (res) {
            let records = res.content !== undefined ? res.content : res;

            let userMap = {};
            if (Array.isArray(records)) {
                records.forEach((r) => {
                    // Lấy ID người dùng (ưu tiên userId -> user.id -> id)
                    let userId = r.userId || (r.user ? r.user.id : "N/A");

                    // Lấy fullName (ưu tiên userFullName -> user.fullName -> fullName -> username)
                    let fullName =
                        r.userFullName ||
                        (r.user ? r.user.fullName : null) ||
                        r.fullName ||
                        r.userUsername ||
                        r.username ||
                        "Chưa cập nhật";

                    // Khóa định danh gom nhóm dựa trên userId nếu có, nếu không dựa vào fullName
                    let key = userId !== "N/A" ? userId : fullName;
                    let bookCount = r.details
                        ? r.details.length
                        : r.books
                          ? r.books.length
                          : 1;

                    if (!userMap[key]) {
                        userMap[key] = {
                            userId: userId,
                            fullName: fullName,
                            totalBorrow: 0,
                        };
                    }
                    userMap[key].totalBorrow += bookCount;
                });
            }

            rawUserRankingData = Object.values(userMap);
            renderRankingTable();
        },
        error: function () {
            $("#rankingTableBody").html(
                '<tr><td colspan="3" style="text-align:center; color:#ef4444;">Không thể tải dữ liệu xếp hạng!</td></tr>',
            );
        },
    });
}

// 3. RENDER BẢNG HÀNG HOÀN CHỈNH
function renderRankingTable() {
    let sortedData = [...rawUserRankingData];

    if (currentSortOrder === "desc") {
        sortedData.sort((a, b) => b.totalBorrow - a.totalBorrow);
    } else {
        sortedData.sort((a, b) => a.totalBorrow - b.totalBorrow);
    }

    let html = "";
    if (sortedData.length === 0) {
        html =
            '<tr><td colspan="3" style="text-align: center; color: #94a3b8;">Chưa có dữ liệu mượn sách</td></tr>';
    } else {
        sortedData.forEach((item) => {
            html += `
                <tr>
                    <td><strong>#${item.userId}</strong></td>
                    <td>${item.fullName}</td>
                    <td>${item.totalBorrow}</td>
                </tr>
            `;
        });
    }

    $("#rankingTableBody").html(html);
}

function setSortOrder(order) {
    currentSortOrder = order;
    if (order === "desc") {
        $("#btnSortDesc").addClass("active");
        $("#btnSortAsc").removeClass("active");
    } else {
        $("#btnSortAsc").addClass("active");
        $("#btnSortDesc").removeClass("active");
    }
    renderRankingTable();
}

function switchTab(tabName) {
    currentTab = tabName;
    $(".tab-btn").removeClass("active");
    $(event.target).addClass("active");

    if (tabName === "USER") {
        $("#rankingTitle").text("Xếp hạng lượng mượn sách");
        renderRankingTable();
    } else {
        $("#rankingTitle").text(`Thống kê theo ${tabName}`);
        $("#rankingTableBody").html(
            '<tr><td colspan="3" style="text-align: center; color: #94a3b8;">Đang cập nhật tính năng...</td></tr>',
        );
    }
}

function logout() {
    if (confirm("Bạn có muốn đăng xuất không?")) {
        localStorage.removeItem("loginInfor");
        window.location.href = "./login.html";
    }
}
