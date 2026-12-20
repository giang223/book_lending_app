import {
    addUserNewAPI,
    deleteUserAPI,
    getUsersPageAPI,
    updateUserAPI,
} from "../../API/UserApi";
import { FETCH_USER_PAGE } from "../constants/UserConstants";

export const actionFetchUserPageRedux = (data) => ({
    type: FETCH_USER_PAGE,
    payload: {
        content: data?.content || [],
        totalPages: data?.totalPages || 0,
        totalElements: data?.totalElements || 0,
        currentPage: data?.number || 0,
        pageSize: data?.size || 10,
    },
});

export const actionFetchUserPageAPI =
    (params = { page: 0, size: 10 }) =>
    async (dispatch) => {
        const data = await getUsersPageAPI(params);
        dispatch(actionFetchUserPageRedux(data));
    };

export const actionAddUserAPI =
    (userData, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        await addUserNewAPI(userData);
        dispatch(actionFetchUserPageAPI(currentParams));
    };

export const actionUpdateUserAPI =
    (id, userData, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        try {
            await updateUserAPI(id, userData);
            dispatch(actionFetchUserPageAPI(currentParams));
        } catch (error) {
            throw error;
        }
    };

export const actionDeleteUserAPI =
    (id, currentParams = { page: 0, size: 10 }) =>
    async (dispatch) => {
        try {
            await deleteUserAPI(id);
            dispatch(actionFetchUserPageAPI(currentParams));
        } catch (error) {
            throw error;
        }
    };
