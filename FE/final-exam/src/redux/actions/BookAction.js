import {
    addBookNewAPI,
    deleteBookAPI,
    getBooksPageAPI,
    updateBookAPI,
} from "../../API/BookApi";
import { FETCH_BOOK_PAGE } from "../constants/BookConstants";

export const actionFetchBookPageRedux = (data) => ({
    type: FETCH_BOOK_PAGE,
    payload: {
        content: data?.content || [],
        totalPages: data?.totalPages || 0,
        totalElements: data?.totalElements || 0,
        currentPage: data?.number || 0,
        pageSize: data?.size || 10,
    },
});

export const actionFetchBookPageAPI =
    (params = { page: 0, size: 10 }) =>
    async (dispatch) => {
        const data = await getBooksPageAPI(params);
        dispatch(actionFetchBookPageRedux(data));
    };

export const actionAddBookAPI =
    (bookData, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        await addBookNewAPI(bookData);
        dispatch(actionFetchBookPageAPI(currentParams));
    };

export const actionUpdateBookAPI =
    (id, bookData, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        try {
            await updateBookAPI(id, bookData);
            dispatch(actionFetchBookPageAPI(currentParams));
        } catch (error) {
            throw error;
        }
    };

export const actionDeleteBookAPI =
    (id, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        try {
            await deleteBookAPI(id);
            dispatch(actionFetchBookPageAPI(currentParams));
        } catch (error) {
            throw error;
        }
    };
