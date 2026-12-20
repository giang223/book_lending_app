import {
    FETCH_BORROW_RECORD_PAGE,
    FETCH_PENDING_BORROW_LIST,
} from "../constants/BorrowConstant";

const initialState = {
    borrowRecords: [],
    totalElements: 0,
    totalPages: 0,
    currentPage: 0,
    pageSize: 10,

    pendingBorrows: [],
};

export const borrowReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_BORROW_RECORD_PAGE:
            return {
                ...state,
                borrowRecords: action.payload.content || [],
                totalElements: action.payload.totalElements || 0,
                totalPages: action.payload.totalPages || 0,
                currentPage: action.payload.number || 0,
                pageSize: action.payload.size || 10,
            };

        case FETCH_PENDING_BORROW_LIST:
            return {
                ...state,
                pendingBorrows: action.payload || [],
            };

        default:
            return state;
    }
};
