import { LOGIN_SUCCESS, LOGOUT } from "../constants/AuthConstant";

export const loginSuccess = (userData) => ({
    type: LOGIN_SUCCESS,
    payload: userData,
});

export const logoutUser = () => async (dispatch) => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cartItems");

    dispatch({ type: LOGOUT });
};
