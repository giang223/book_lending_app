import {
    ADD_TO_CART,
    CLEAR_CART,
    CLOSE_CART,
    OPEN_CART,
    REMOVE_FROM_CART,
    SET_CART_ITEMS,
} from "../constants/CartConstants";

const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];

const initialState = {
    cartItems: savedCart,
    isCartOpen: false,
};

export const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART: {
            const newBook = action.payload;
            const isExist = state.cartItems.some(
                (item) => item.id === newBook.id,
            );

            if (isExist) return state;

            return {
                ...state,
                cartItems: [...state.cartItems, newBook],
            };
        }

        case REMOVE_FROM_CART:
            return {
                ...state,
                cartItems: state.cartItems.filter(
                    (item) => item.id !== action.payload,
                ),
            };

        case CLEAR_CART:
            return {
                ...state,
                cartItems: [],
            };

        case OPEN_CART:
            return {
                ...state,
                isCartOpen: true,
            };

        case CLOSE_CART:
            return {
                ...state,
                isCartOpen: false,
            };

        case SET_CART_ITEMS:
            return {
                ...state,
                cartItems: action.payload,
            };

        default:
            return state;
    }
};
