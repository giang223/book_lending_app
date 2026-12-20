import React from "react";
import "./User.css";
export default function UserActionButtons(props) {
    const { onOpenEditModal, onOpenChangePasswordModal } = props;

    return (
        <div className="profile-actions-bar">
            <button
                type="button"
                className="btn-action-primary"
                onClick={onOpenEditModal}
            >
                Chỉnh sửa thông tin cá nhân
            </button>
            <button
                type="button"
                className="btn-action-secondary"
                onClick={onOpenChangePasswordModal}
            >
                Thay đổi mật khẩu
            </button>
        </div>
    );
}
