import React, { useEffect } from "react";
import HeaderContainer from "./HeaderContainer";
import { Outlet, useLocation } from "react-router-dom";
import FooterContainer from "./FooterContainer";
import CartModal from "../../components/cart/CartModal";

function AppLayout() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return (
        <div
            className="app-container"
            style={{ width: "100vw", maxWidth: "100vw", margin: 0, padding: 0 }}
        >
            <HeaderContainer />
            <main className="main-content">
                <Outlet />
            </main>
            <CartModal />
            <FooterContainer />
        </div>
    );
}

export default AppLayout;
