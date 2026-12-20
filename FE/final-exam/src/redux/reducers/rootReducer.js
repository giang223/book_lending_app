import { combineReducers } from "redux";
import { authReducer } from "./authReducer";
import { borrowReducer } from "./borrowReducer";
import { bookReducer } from "./bookReducer";
import { userReducer } from "./userReducer";
import { cartReducer } from "./cartReducer";
import { userHistoryReducer } from "./userHistoryReducer";
const rootReducers = combineReducers({
    auth: authReducer,
    borrows: borrowReducer,
    book: bookReducer,
    user: userReducer,
    cart: cartReducer,
    userHistory: userHistoryReducer,
});

export default rootReducers;
