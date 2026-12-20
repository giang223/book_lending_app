import {
    approveBorrowRecordAPI,
    confirmPickupdAPI,
    createBorrowRecordAPI,
    deleteBorrowRecordAPI,
    getBorrowRecordsPageAPI,
    getListBorrowPendingAPI,
    rejectBorrowRecordAPI,
    updateBorrowRecordAPI,
} from "../../API/BorrowAPI";
import {
    FETCH_BORROW_RECORD_PAGE,
    FETCH_PENDING_BORROW_LIST,
} from "../constants/BorrowConstant";

export let actionFetchPendingBorrowAPI = () => {
    return (dispatch) => {
        return getListBorrowPendingAPI().then((pendingList) => {
            dispatch(actionFetchPendingBorrowRedux(pendingList));
        });
    };
};

export let actionFetchPendingBorrowRedux = (pendingListAPI) => {
    return {
        type: FETCH_PENDING_BORROW_LIST,
        payload: pendingListAPI,
    };
};

export const actionFetchBorrowRecordPageRedux = (data) => ({
    type: FETCH_BORROW_RECORD_PAGE,
    payload: data,
});

export const actionFetchBorrowRecordPageAPI =
    (params = { page: 0, size: 10, sort: "id,desc" }) =>
    async (dispatch) => {
        try {
            const data = await getBorrowRecordsPageAPI(params);
            dispatch(actionFetchBorrowRecordPageRedux(data));
        } catch (error) {
            console.error("Lỗi tải danh sách phiếu mượn:", error);
        }
    };

export const actionAddBorrowRecordAPI =
    (formData, currentParams) => async (dispatch) => {
        await createBorrowRecordAPI(formData);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
    };

export const actionUpdateBorrowRecordAPI =
    (id, formData, currentParams) => async (dispatch) => {
        await updateBorrowRecordAPI(id, formData);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
    };

export const actionDeleteBorrowRecordAPI =
    (id, currentParams) => async (dispatch) => {
        await deleteBorrowRecordAPI(id);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
    };

export const actionApproveBorrowRecordAPI =
    (id, currentParams) => async (dispatch) => {
        await approveBorrowRecordAPI(id);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
        dispatch(actionFetchPendingBorrowAPI);
    };

export const actionRejectBorrowRecordAPI =
    (id, currentParams) => async (dispatch) => {
        await rejectBorrowRecordAPI(id);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
    };

export const actionConfirmPickupAPI =
    (id, currentParams) => async (dispatch) => {
        await confirmPickupdAPI(id);
        dispatch(actionFetchBorrowRecordPageAPI(currentParams));
    };
