import React, { useState, useEffect } from "react";
import "./HeaderContainer.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import Logo from "../../components/common/Logo";
import SearchBox from "../../components/common/SearchBox";
import AuthButton from "../../components/header/AuthButton";
import CartIcon from "../../components/header/CartIcon";
import NavMenu from "../../components/header/NavMenu";
import UserMenu from "../../components/header/UserMenu";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../redux/actions/AuthAction";
import { openCart } from "../../redux/actions/CartAction";

function HeaderContainer() {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const cartItems = useSelector((state) => state.cart.cartItems) || [];
    const [keyword, setKeyword] = useState(searchParams.get("search") || "");

    useEffect(() => {
        setKeyword(searchParams.get("search") || "");
    }, [searchParams]);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setKeyword(value);

        if (value.trim()) {
            navigate(`/?search=${encodeURIComponent(value)}`);
        } else {
            navigate("/");
        }
    };

    const handleLogoClick = () => {
        navigate("/");
    };

    const handleLogin = () => {
        navigate("/login");
    };

    const handleRegister = () => {
        navigate("/register");
    };

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate("/login");
    };

    const handleOpenCart = () => {
        dispatch(openCart());
    };

    return (
        <header className="header-container">
            <div className="container">
                <div className="header-flex-box">
                    <Logo onLogoClick={handleLogoClick} />
                    <NavMenu />
                    <SearchBox
                        keyword={keyword}
                        onInputChange={handleInputChange}
                    />
                    <CartIcon
                        count={cartItems.length}
                        onClick={handleOpenCart}
                    />
                    {user ? (
                        <UserMenu user={user} onLogout={handleLogout} />
                    ) : (
                        <AuthButton
                            onLogin={handleLogin}
                            onRegister={handleRegister}
                        />
                    )}
                </div>
            </div>
        </header>
    );
}

export default HeaderContainer;
