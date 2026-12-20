import { toast } from "react-toastify";
import { setCartItems } from "../redux/actions/CartAction";
import { fetchBorrowHistoryAPI } from "../redux/actions/UserHistoryAction";

export const syncCartWithBorrowedBooks = () => async (dispatch, getState) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
        await dispatch(fetchBorrowHistoryAPI());

        const { cartItems } = getState().cart;
        if (!Array.isArray(cartItems) || cartItems.length === 0) return;
        const records = getState().userHistory.borrowRecords || [];

        const activeStatuses = ["PENDING", "APPROVED", "BORROWED"];

        const borrowedBookIds = new Set();
        records.forEach((record) => {
            if (activeStatuses.includes(record.status)) {
                record.details?.forEach((detail) => {
                    const id = detail.bookId || detail.book?.id;
                    if (id) borrowedBookIds.add(Number(id));
                });
            }
        });

        const updatedCart = cartItems.filter((item) => {
            const itemId = Number(item.id || item.bookId);
            return !borrowedBookIds.has(itemId);
        });

        if (updatedCart.length < cartItems.length) {
            const removedCount = cartItems.length - updatedCart.length;

            localStorage.setItem("cartItems", JSON.stringify(updatedCart));

            dispatch(setCartItems(updatedCart));

            toast.info(
                `Đã tự động bỏ ${removedCount} cuốn sách khỏi giỏ hàng do bạn đã mượn hoặc đang chờ duyệt phiếu mượn cuốn sách này!`,
            );
        }
    } catch (error) {
        console.error("Lỗi kiểm tra giỏ hàng khi đăng nhập:", error);
    }
};
