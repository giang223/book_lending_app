const BASE_BOOK_URL = "http://localhost:8085/api/v1/books";
const BASE_BORROW_URL = "http://localhost:8085/api/v1/borrow_records";

const NO_COVER_IMAGE =
    "https://placehold.co/400x600/f1f5f9/94a3b8?text=Chua+Co+Anh+Bia";

let allBooksList = [];
let currentPage = 1;
const pageSize = 8;

// Mảng chứa các sách người dùng đã chọn mượn [{id: 1, title: '...'}, ...]
let selectedBooks = [];

let toastTimer = null; // Biến lưu timer đếm ngược

function showToast(message, isError = false) {
    var $toast = $("#toastNotification");
    var $icon = $("#toastIcon");

    // 1. Tự động bóc tách JSON nếu chuỗi truyền vào là dạng JSON string/object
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

    $toast.addClass("show");

    // 2. Xóa timer cũ nếu Toast trước đó chưa kịp ẩn
    if (toastTimer) {
        clearTimeout(toastTimer);
    }

    // 3. Tự động ẩn sau 3 giây
    toastTimer = setTimeout(function () {
        $toast.removeClass("show");
    }, 3000);
}
$(document).ready(function () {
    loadUserInfo();
    loadData();

    // Toggle Dropdown Menu Profile
    $("#userMenuToggle").on("click", function (e) {
        e.stopPropagation();
        $("#profileDropdown").toggleClass("show");
    });

    $(document).on("click", function () {
        $("#profileDropdown").removeClass("show");
    });

    // Mở / Đóng Cart Modal
    $("#btnOpenCart").on("click", function () {
        renderCartModal();
        $("#cartModalBackdrop").addClass("show");
    });

    $("#btnCloseCartModal, #btnCancelCartModal").on("click", function () {
        $("#cartModalBackdrop").removeClass("show");
    });

    // Click ngoài modal để đóng
    $("#cartModalBackdrop").on("click", function (e) {
        if ($(e.target).is("#cartModalBackdrop")) {
            $("#cartModalBackdrop").removeClass("show");
        }
    });

    // Đăng xuất
    $("#btnLogout").on("click", function (e) {
        e.preventDefault();
        if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
            localStorage.removeItem("loginInfor");
            window.location.href = "./login.html";
        }
    });

    // Cuộn mượt
    $("#btnLearnMore").on("click", function () {
        const bookSection = document.getElementById("bookListSection");
        if (bookSection) {
            bookSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });

    // Lọc theo từ khóa
    $("#searchInput").on("keyup", function () {
        currentPage = 1;
        filterAndRender();
    });

    // Xử lý khi nhấn nút Thêm/Bỏ chọn mượn sách tại từng Card
    $(document).on("click", ".btn-borrow", function () {
        var bookId = $(this).data("id");
        var bookTitle = $(this).data("title");
        toggleSelectBook(bookId, bookTitle);
    });

    // Nút SUBMIT gửi toàn bộ danh sách ID sách về API /user-create
    $("#btnSubmitBorrow").on("click", function () {
        submitBorrowRequest();
    });
});

function loadUserInfo() {
    var loginInfo = JSON.parse(localStorage.getItem("loginInfor")) || {};
    var displayName =
        loginInfo.fullName || loginInfo.username || "Nguyen Van A";
    var displayEmail = loginInfo.email || "user@example.com";

    console.log(loginInfo.avatarUrl);
    $("#userNameDisplay").text(displayName);
    $("#userEmailDisplay").text(displayEmail);

    if (loginInfo.avatarUrl) {
        var avatarPath = "./img_user/" + loginInfo.avatarUrl;
        $(".avatar-circle").html(
            `<img src="${avatarPath}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" />`,
        );
    }
}

function loadData() {
    var loginInfo = JSON.parse(localStorage.getItem("loginInfor")) || {};
    var token = loginInfo.token;

    $.ajax({
        url: BASE_BOOK_URL,
        type: "GET",
        dataType: "json",
        headers: {
            Authorization: "Bearer " + token,
        },
        success: function (response) {
            allBooksList = Array.isArray(response)
                ? response
                : response.content || [];
            filterAndRender();
        },
        error: function (xhr) {
            if (xhr.status === 401 || xhr.status === 403) {
                showToast(
                    "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại!",
                    true,
                );
                setTimeout(function () {
                    window.location.href = "./login.html";
                }, 1500);
            } else {
                $("#booksContainer").html(
                    `<p style="grid-column: 1/-1; text-align: center; color: #ef4444;">Không thể kết nối API máy chủ.</p>`,
                );
            }
        },
    });
}

function filterAndRender() {
    var searchKeyword = $("#searchInput").val().trim().toLowerCase();

    var filteredBooks = allBooksList;
    if (searchKeyword !== "") {
        filteredBooks = allBooksList.filter(function (book) {
            var title = (book.title || "").toLowerCase();
            var author = (book.author || "").toLowerCase();
            return (
                title.includes(searchKeyword) || author.includes(searchKeyword)
            );
        });
    }

    renderGridAndPaging(filteredBooks);
}

function renderGridAndPaging(books) {
    if (!books || books.length === 0) {
        $("#booksContainer").html(
            `<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 40px 0;">Không tìm thấy sách nào phù hợp.</p>`,
        );
        $("#paginationContainer").empty();
        return;
    }

    var startIndex = (currentPage - 1) * pageSize;
    var pageBooks = books.slice(startIndex, startIndex + pageSize);

    var gridHtml = "";
    pageBooks.forEach(function (book) {
        var imageUrl = NO_COVER_IMAGE;
        if (book.imageUrl && book.imageUrl.trim() !== "") {
            imageUrl = book.imageUrl.startsWith("http")
                ? book.imageUrl
                : "./img_book/" + book.imageUrl;
        }

        var availableCopies =
            book.availableCopies !== undefined && book.availableCopies !== null
                ? book.availableCopies
                : 0;
        var isAvailable = availableCopies > 0;

        // Kiểm tra xem cuốn sách này đã có trong danh sách chọn chưa
        var isSelected = selectedBooks.some((item) => item.id === book.id);

        gridHtml += `
            <div class="book-card">
                <div class="book-cover-wrapper">
                    <img src="${imageUrl}" class="book-cover" alt="${book.title}" onerror="this.onerror=null; this.src='${NO_COVER_IMAGE}';" />
                </div>
                <h3 class="book-title" title="${book.title}">${book.title}</h3>
                
                <div class="info-badge">
                    <i class="fa-solid fa-user"></i>
                    <span>${book.author || "Tác giả chưa cập nhật"}</span>
                </div>

                <div class="quantity-badge ${!isAvailable ? "out-of-stock" : ""}">
                    <i class="fa-solid fa-cubes"></i> 
                    <span>${isAvailable ? "Còn " + availableCopies + " quyển" : "Hết sách"}</span>
                </div>

                <button class="btn-borrow ${isSelected ? "added" : ""}" 
                        data-id="${book.id}" 
                        data-title="${book.title}" 
                        ${!isAvailable ? "disabled" : ""}>
                    ${
                        !isAvailable
                            ? "Hết sách"
                            : isSelected
                              ? '<i class="fa-solid fa-check"></i> Đã chọn'
                              : '<i class="fa-solid fa-plus"></i> Thêm vào danh sách'
                    }
                </button>
            </div>
        `;
    });

    $("#booksContainer").html(gridHtml);
    renderPagination(books.length);
}

function renderPagination(totalItems) {
    var totalPages = Math.ceil(totalItems / pageSize);
    if (totalPages <= 1) {
        $("#paginationContainer").empty();
        return;
    }

    var paginationHtml = "";
    for (var i = 1; i <= totalPages; i++) {
        paginationHtml += `<button class="page-btn ${i === currentPage ? "active" : ""}" onclick="goToPage(${i})">${i}</button>`;
    }
    $("#paginationContainer").html(paginationHtml);
}

function goToPage(page) {
    currentPage = page;
    filterAndRender();
}

// Thêm / Bỏ sách ra khỏi giỏ
function toggleSelectBook(bookId, bookTitle) {
    const index = selectedBooks.findIndex((item) => item.id === bookId);
    if (index > -1) {
        selectedBooks.splice(index, 1);
    } else {
        selectedBooks.push({ id: bookId, title: bookTitle });
    }

    $("#cartBadgeCount").text(selectedBooks.length);
    filterAndRender();
    renderCartModal();
}

// Render dữ liệu vào Modal Giỏ Hàng
function renderCartModal() {
    if (selectedBooks.length === 0) {
        $("#cartItemList").empty();
        $("#cartEmptyMsg").show();
        $("#btnSubmitBorrow").prop("disabled", true).css("opacity", "0.5");
        return;
    }

    $("#cartEmptyMsg").hide();
    $("#btnSubmitBorrow").prop("disabled", false).css("opacity", "1");

    let listHtml = "";
    selectedBooks.forEach((book) => {
        listHtml += `
            <li class="cart-item">
                <span class="cart-item-title">${book.title}</span>
                <i class="fa-solid fa-trash cart-item-remove" onclick="toggleSelectBook(${book.id}, '')" title="Xóa"></i>
            </li>
        `;
    });
    $("#cartItemList").html(listHtml);
}

// Gửi Request POST tới API /user-create
function submitBorrowRequest() {
    if (selectedBooks.length === 0) {
        showToast("Vui lòng chọn ít nhất 1 cuốn sách!", true);
        return;
    }

    var loginInfo = JSON.parse(localStorage.getItem("loginInfor")) || {};
    var token = loginInfo.token;

    const bookIdsArray = selectedBooks.map((book) => book.id);

    const payload = {
        bookIds: bookIdsArray,
    };

    $.ajax({
        url: `${BASE_BORROW_URL}/user-create`,
        type: "POST",
        contentType: "application/json",
        headers: { Authorization: "Bearer " + token },
        data: JSON.stringify(payload),
        success: function (response) {
            var msg =
                typeof response === "string" && response.trim() !== ""
                    ? response
                    : "Gửi yêu cầu mượn sách thành công, vui lòng chờ duyệt!";
            showToast(msg);
            selectedBooks = [];
            $("#cartBadgeCount").text(0);
            $("#cartModalBackdrop").removeClass("show");
            loadData();
        },
        error: function (xhr) {
            var errorMsg =
                xhr.responseText ||
                xhr.responseJSON?.message ||
                "Lỗi tạo yêu cầu mượn sách!";
            showToast(errorMsg, true);
        },
    });
}
