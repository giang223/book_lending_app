import {
    FETCH_BORROW_HISTORY_FAILURE,
    FETCH_BORROW_HISTORY_REQUEST,
    FETCH_BORROW_HISTORY_SUCCESS,
} from "../constants/UserHistoryConstants";

const initialState = {
    borrowRecords: [],
    borrowedBookIds: new Set(),
    loadingBorrow: false,
    error: null,
};

export const userHistoryReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_BORROW_HISTORY_REQUEST:
            return {
                ...state,
                loadingBorrow: true,
                error: null,
            };

        case FETCH_BORROW_HISTORY_SUCCESS: {
            const records = action.payload || [];
            const ids = new Set();

            records.forEach((record) => {
                if (record.details && Array.isArray(record.details)) {
                    record.details.forEach((detail) => {
                        if (
                            detail.status === "PENDING" ||
                            detail.status === "APPROVED" ||
                            detail.status === "BORROWED"
                        ) {
                            ids.add(detail.bookId);
                        }
                    });
                }
            });

            return {
                ...state,
                loadingBorrow: false,
                borrowRecords: records,
                borrowedBookIds: ids,
            };
        }

        case FETCH_BORROW_HISTORY_FAILURE:
            return {
                ...state,
                loadingBorrow: false,
                error: action.payload,
            };

        default:
            return state;
    }
};
