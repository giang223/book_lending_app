import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button } from "reactstrap";
import "./AdminSidebar.css";
import { logoutUser } from "../../redux/actions/AuthAction";
export default function AdminSidebar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate("/login");
    };

    const menuItems = [
        { path: "/admin", label: "Dashboard", end: true },
        { path: "/admin/books", label: "Quản lý Sách" },
        { path: "/admin/borrows", label: "Quản lý Mượn / Trả" },
        { path: "/admin/users", label: "Quản lý Người dùng" },
    ];

    return (
        <aside className="admin-sidebar d-flex flex-column p-3 text-white">
            <div className="d-flex align-items-center mb-4 pb-3 sidebar-brand">
                <img
                    src={process.env.PUBLIC_URL + "/logo.svg"}
                    alt="Logo"
                    width="32"
                    height="32"
                    className="me-2"
                />
                <span className="fs-5 fw-bold text-light">Admin</span>
            </div>

            <ul className="nav nav-pills flex-column mb-auto">
                {menuItems.map((item) => (
                    <li className="nav-item mb-1" key={item.path}>
                        <NavLink
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) =>
                                `nav-link py-2 px-3 rounded sidebar-link ${
                                    isActive ? "active" : ""
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <div className="pt-3 sidebar-footer">
                <Button
                    color="outline-danger"
                    className="w-100 fw-bold d-flex justify-content-center align-items-center"
                    onClick={handleLogout}
                >
                    Đăng xuất
                </Button>
            </div>
        </aside>
    );
}
