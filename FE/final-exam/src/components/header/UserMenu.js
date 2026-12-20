import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import LogoutModal from "../common/LogoutModal";

function UserMenu(props) {
    const { user, onLogout } = props;

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogoutClick = () => {
        setDropdownOpen(false);
        setShowLogoutModal(true);
    };

    const handleConfirmLogout = () => {
        setShowLogoutModal(false);
        if (onLogout) {
            onLogout();
        }
    };

    const getAvatarSrc = (avatarUrl) => {
        if (!avatarUrl) return "/img_user/default-user.jpg";
        return `/img_user/${avatarUrl}`;
    };

    return (
        <div ref={dropdownRef} className="user-menu-wrapper">
            <div
                className="user-info-trigger"
                onClick={() => setDropdownOpen((prev) => !prev)}
            >
                <span className="user-name-text">{user?.username}</span>
                <img
                    src={getAvatarSrc(user?.avatarUrl)}
                    alt={user?.username || "Avatar"}
                    className="user-avatar-img"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/img_user/default-user.png";
                    }}
                />
            </div>

            {dropdownOpen && (
                <div className="user-dropdown-box">
                    <Link
                        to="/profile"
                        className="dropdown-menu-item"
                        onClick={() => setDropdownOpen(false)}
                    >
                        Thông tin cá nhân
                    </Link>
                    <Link
                        to="/borrow"
                        className="dropdown-menu-item"
                        onClick={() => setDropdownOpen(false)}
                    >
                        Lịch sử mượn
                    </Link>
                    <div className="dropdown-divider-line"></div>
                    <button
                        type="button"
                        className="dropdown-menu-item logout-btn-item"
                        onClick={handleLogoutClick}
                    >
                        Đăng xuất
                    </button>
                </div>
            )}

            <LogoutModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={handleConfirmLogout}
            />
        </div>
    );
}

export default UserMenu;
