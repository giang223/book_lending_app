import { FETCH_BOOK_PAGE } from "../constants/BookConstants";

const initialState = {
    books: [],
    totalPages: 0,
    totalElements: 0,
    currentPage: 0,
    pageSize: 10,
};

export const bookReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_BOOK_PAGE:
            return {
                ...state,
                books: action.payload.content,
                totalPages: action.payload.totalPages,
                totalElements: action.payload.totalElements,
                currentPage: action.payload.currentPage,
                pageSize: action.payload.pageSize,
            };
        default:
            return state;
    }
};
