import { api } from "./api";

export const getUserBorrowHistoryAPI = (
    page = 0,
    size = 5,
    sort = "id,desc",
) => {
    return api("GET", "borrow_records/user/history", {
        page: page,
        size: size,
        sort: sort,
    });
};
export const createBorrowRequestAPI = async (bookIds) => {
    return api("POST", "borrow_records/user/create", { bookIds: bookIds });
};

export const cancelBorrowRequestAPI = async (borrowId) => {
    let url = "borrow_records/user/cancel/" + borrowId;
    return api("PUT", url, null);
};

export const getListBorrowPendingAPI = () => {
    return api("GET", "borrow_records/pending", null);
};

export const getCountBorrowedBook = () => {
    return api("GET", "borrow_records/countBorrowedBook", null);
};

export const getTopBorrowedBooksAPI = () => {
    return api("GET", "borrow_records/topBorrowBooks", {
        page: 0,
        size: 5,
    });
};

export const getTopBorrowersAPI = () => {
    return api("GET", "borrow_records/topBorrowers", null);
};

export const getBorrowRecordsPageAPI = (params) => {
    const finalParams = {
        ...params,
        sort: "id,desc",
    };
    return api("GET", "borrow_records", finalParams);
};

export const createBorrowRecordAPI = (formData) => {
    return api("POST", "borrow_records", formData);
};

export const deleteBorrowRecordAPI = (id) => {
    let url = "borrow_records/" + id;
    return api("DELETE", url, null);
};

export const updateBorrowRecordAPI = (id, formData) => {
    let url = "borrow_records/" + id;
    return api("PUT", url, formData);
};

export const approveBorrowRecordAPI = (id) => {
    let url = "borrow_records/approve/" + id;
    return api("PUT", url, null);
};

export const rejectBorrowRecordAPI = (id) => {
    let url = "borrow_records/reject/" + id;
    return api("PUT", url, null);
};

export const confirmPickupdAPI = (id) => {
    let url = "borrow_records/confirm-pickup/" + id;
    return api("PUT", url, null);
};
