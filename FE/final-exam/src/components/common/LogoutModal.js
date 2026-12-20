import React from "react";
import "./LogoutModal.css";
export default function LogoutModal(props) {
    const { isOpen, onClose, onConfirm } = props;

    if (!isOpen) return null;

    return (
        <div className="logout-modal-overlay">
            <div className="logout-modal-content">
                <h3 className="logout-modal-title">Xác nhận đăng xuất</h3>
                <p className="logout-modal-text">
                    Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?
                </p>
                <div className="logout-modal-actions">
                    <button
                        type="button"
                        className="logout-btn-cancel"
                        onClick={onClose}
                    >
                        Hủy
                    </button>
                    <button
                        type="button"
                        className="logout-btn-confirm"
                        onClick={onConfirm}
                    >
                        Đăng xuất
                    </button>
                </div>
            </div>
        </div>
    );
}
