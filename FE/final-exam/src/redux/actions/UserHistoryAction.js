import { getUserBorrowHistoryAPI } from "../../API/BorrowAPI";
import {
    FETCH_BORROW_HISTORY_FAILURE,
    FETCH_BORROW_HISTORY_REQUEST,
    FETCH_BORROW_HISTORY_SUCCESS,
} from "../constants/UserHistoryConstants";

// user
export const fetchBorrowHistoryRequestRedux = () => ({
    type: FETCH_BORROW_HISTORY_REQUEST,
});

export const fetchBorrowHistorySuccessRedux = (data) => ({
    type: FETCH_BORROW_HISTORY_SUCCESS,
    payload: data,
});

export const fetchBorrowHistoryFailureRedux = (error) => ({
    type: FETCH_BORROW_HISTORY_FAILURE,
    payload: error,
});

export const fetchBorrowHistoryAPI = () => async (dispatch) => {
    dispatch(fetchBorrowHistoryRequestRedux());

    try {
        const historyRes = await getUserBorrowHistoryAPI(0, 1000);
        const historyContent = historyRes?.content || [];

        dispatch(fetchBorrowHistorySuccessRedux(historyContent));
    } catch (error) {
        console.error("Lỗi khi tải lịch sử mượn:", error);

        const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "Không thể tải lịch sử mượn sách";

        dispatch(fetchBorrowHistoryFailureRedux(errorMessage));
    }
};
