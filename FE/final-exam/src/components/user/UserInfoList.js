import React from "react";
import "./User.css";
function UserInfoList(props) {
    const { user } = props;

    const getAvatarSrc = (avatarUrl) => {
        if (!avatarUrl) return "/img_user/default-avatar.png";
        return `/img_user/${avatarUrl}`;
    };
    return (
        <div className="user-info-section">
            <div className="profile-avatar-header">
                <img
                    src={getAvatarSrc(user?.avatarUrl)}
                    alt={user?.username || "Avatar"}
                    className="profile-avatar-img-large"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/img_user/default-user.jpg";
                    }}
                />
                <div className="profile-avatar-info">
                    <h3 className="profile-display-name">
                        {user?.fullName || user?.username || "Người dùng"}
                    </h3>
                    <span className="profile-role-badge">Thành viên</span>
                </div>
            </div>

            <div className="profile-info-group">
                <div className="info-item-row">
                    <span className="info-label">Tên tài khoản:</span>
                    <span className="info-value">
                        {user?.username || "Chưa cập nhật"}
                    </span>
                </div>
                <div className="info-item-row">
                    <span className="info-label">Họ và tên:</span>
                    <span className="info-value">
                        {user?.fullName || "Chưa cập nhật"}
                    </span>
                </div>
                <div className="info-item-row">
                    <span className="info-label">Địa chỉ Email:</span>
                    <span className="info-value">
                        {user?.email || "Chưa cập nhật"}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default UserInfoList;
