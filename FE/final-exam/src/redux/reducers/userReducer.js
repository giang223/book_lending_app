import { FETCH_USER_PAGE } from "../constants/UserConstants";

const initialState = {
    users: [],
    totalPages: 0,
    totalElements: 0,
    currentPage: 0,
    pageSize: 10,
};

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_USER_PAGE:
            return {
                ...state,
                users: action.payload.content,
                totalPages: action.payload.totalPages,
                totalElements: action.payload.totalElements,
                currentPage: action.payload.currentPage,
                pageSize: action.payload.pageSize,
            };
        default:
            return state;
    }
};
