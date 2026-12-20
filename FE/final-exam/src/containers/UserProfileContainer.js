import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changePasswordAPI, profileUpdateAPI } from "../API/UserApi";
import ChangePasswordModal from "../components/user/ChangePasswordModal";
import EditProfileModal from "../components/user/EditProfileModal";
import UserActionButtons from "../components/user/UserActionButtons";
import UserInfoList from "../components/user/UserInfoList";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess, logoutUser } from "../redux/actions/AuthAction";
import { toast } from "react-toastify";

function UserProfileContainer() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] =
        useState(false);
    const [passwordServerError, setPasswordServerError] = useState("");

    const handleSaveProfile = async (formData) => {
        try {
            const res = await profileUpdateAPI(formData);
            const updatedData = res;

            if (updatedData) {
                const newUserObj = {
                    ...user,
                    fullName: updatedData.fullName ?? user?.fullName,
                    email: updatedData.email ?? user?.email,
                    avatarUrl: updatedData.avatarUrl ?? user?.avatarUrl,
                };

                const token = localStorage.getItem("token");
                localStorage.setItem("user", JSON.stringify(newUserObj));
                dispatch(loginSuccess({ user: newUserObj, token }));

                setIsEditModalOpen(false);
                toast.success("Cập nhật thông tin thành công!");
            }
        } catch (error) {
            console.error("Lỗi cập nhật thông tin:", error);
            const errorMsg =
                error.response?.data?.message ||
                "Cập nhật thất bại, vui lòng thử lại!";
            toast.success(errorMsg);
        }
    };

    const handleSavePassword = async (passwordData) => {
        setPasswordServerError("");
        try {
            await changePasswordAPI(passwordData);

            alert("Đổi mật khẩu thành công. Vui lòng đăng nhập lại!");
            setIsChangePasswordModalOpen(false);

            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("cartItems");
            dispatch(logoutUser());
            navigate("/login");
        } catch (error) {
            console.error("Lỗi đổi mật khẩu:", error);
            const errorMsg =
                error.response?.data?.message ||
                "Mật khẩu hiện tại không chính xác!";
            setPasswordServerError(errorMsg);
        }
    };

    return (
        <section className="profile-content-main flex-grow-1">
            <h2 className="profile-section-title">Thông tin cá nhân</h2>

            <UserInfoList user={user} />

            <UserActionButtons
                onOpenEditModal={() => setIsEditModalOpen(true)}
                onOpenChangePasswordModal={() => {
                    setPasswordServerError("");
                    setIsChangePasswordModalOpen(true);
                }}
            />

            <EditProfileModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                user={user}
                onSave={handleSaveProfile}
            />

            <ChangePasswordModal
                isOpen={isChangePasswordModalOpen}
                onClose={() => setIsChangePasswordModalOpen(false)}
                onSave={handleSavePassword}
                serverError={passwordServerError}
            />
        </section>
    );
}

export default UserProfileContainer;
