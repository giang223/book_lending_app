import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    CLEAR_CART,
    OPEN_CART,
    CLOSE_CART,
    SET_CART_ITEMS,
} from "../constants/CartConstants";

export const addToCart = (book) => (dispatch, getState) => {
    dispatch({
        type: ADD_TO_CART,
        payload: book,
    });

    const { cartItems } = getState().cart;
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
};

export const removeFromCart = (bookId) => (dispatch, getState) => {
    dispatch({
        type: REMOVE_FROM_CART,
        payload: bookId,
    });

    const { cartItems } = getState().cart;
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
};

export const clearCart = () => (dispatch) => {
    localStorage.removeItem("cartItems");
    dispatch({
        type: CLEAR_CART,
    });
};

export const openCart = () => ({
    type: OPEN_CART,
});

export const closeCart = () => ({
    type: CLOSE_CART,
});

export const setCartItems = (items) => (dispatch) => {
    localStorage.setItem("cartItems", JSON.stringify(items));
    dispatch({
        type: SET_CART_ITEMS,
        payload: items,
    });
};
