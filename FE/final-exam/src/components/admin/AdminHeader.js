import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { actionFetchPendingBorrowAPI } from "../../redux/actions/BorrowAction";
import NotificationDropdown from "./header/NotificationDropdown";
import HeaderProfile from "./header/HeaderProfile";
import BorrowDetailModal from "./header/BorrowDetailModal";

function AdminHeader() {
    const dispatch = useDispatch();

    const [selectedBorrow, setSelectedBorrow] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        dispatch(actionFetchPendingBorrowAPI());
    }, [dispatch]);

    const handleOpenDetail = (borrowItem) => {
        setSelectedBorrow(borrowItem);
        setIsModalOpen(true);
        console.log(selectedBorrow);
    };

    const toggleModal = () => setIsModalOpen(!isModalOpen);
    return (
        <>
            <header className="admin-header d-flex align-items-center justify-content-between px-4">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 fw-bold text-dark">
                        Hệ Thống Quản Lý Thư Viện
                    </h5>
                </div>

                <div className="d-flex align-items-center gap-4">
                    <NotificationDropdown onSelectBorrow={handleOpenDetail} />
                    <HeaderProfile />
                </div>
            </header>
            {selectedBorrow && (
                <BorrowDetailModal
                    isOpen={isModalOpen}
                    toggle={toggleModal}
                    borrow={selectedBorrow}
                />
            )}
        </>
    );
}

export default AdminHeader;
