import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Nav, NavItem, NavLink, Card, CardBody, Button } from "reactstrap";
import "./UserSidebar.css";
import LogoutModal from "../components/common/LogoutModal";
import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/actions/AuthAction";

function UserSidebarContainer(props) {
    const { activeMenu } = props;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const handleConfirmLogout = () => {
        dispatch(logoutUser);
        setIsLogoutModalOpen(false);
        navigate("/login");
    };

    return (
        <>
            <Card className="user-sidebar-card border-0 shadow-sm mb-4">
                <CardBody className="p-3">
                    <Nav vertical pills className="sidebar-nav">
                        <NavItem className="mb-2">
                            <NavLink
                                className={`sidebar-nav-link ${activeMenu === "profile" ? "active" : ""}`}
                                onClick={() => navigate("/profile")}
                                style={{ cursor: "pointer" }}
                            >
                                <i className="bi bi-person-circle me-2"></i>{" "}
                                Thông tin cá nhân
                            </NavLink>
                        </NavItem>

                        <NavItem className="mb-2">
                            <NavLink
                                className={`sidebar-nav-link ${activeMenu === "borrow" ? "active" : ""}`}
                                onClick={() => navigate("/borrow")}
                                style={{ cursor: "pointer" }}
                            >
                                <i className="bi bi-clock-history me-2"></i>{" "}
                                Lịch sử mượn sách
                            </NavLink>
                        </NavItem>

                        <NavItem className="mt-2 pt-2 border-top">
                            <Button
                                color="danger"
                                outline
                                block
                                className="w-100 text-start d-flex align-items-center justify-content-center gap-2 btn-logout"
                                onClick={() => setIsLogoutModalOpen(true)}
                            >
                                <i className="bi bi-box-arrow-right"></i> Đăng
                                xuất
                            </Button>
                        </NavItem>
                    </Nav>
                </CardBody>
            </Card>

            <LogoutModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleConfirmLogout}
            />
        </>
    );
}

export default UserSidebarContainer;
