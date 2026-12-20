import { ToastContainer } from "react-toastify";
import "./App.css";
import { BorrowProvider } from "./components/context/BorrowContext";
import { CartProvider } from "./components/context/CartContext";
import { routes } from "./components/Route/Route";

function App() {
    return (
        <div className="App">
            <ToastContainer position="top-right" autoClose={3000} />
            <BorrowProvider>
                <CartProvider>{routes}</CartProvider>
            </BorrowProvider>
        </div>
    );
}

export default App;
