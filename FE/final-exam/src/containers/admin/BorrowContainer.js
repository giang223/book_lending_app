import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    actionAddBorrowRecordAPI,
    actionApproveBorrowRecordAPI,
    actionConfirmPickupAPI,
    actionDeleteBorrowRecordAPI,
    actionFetchBorrowRecordPageAPI,
    actionRejectBorrowRecordAPI,
    actionUpdateBorrowRecordAPI,
} from "../../redux/actions/BorrowAction";
import Pagination from "../../components/common/Pagination";
import BorrowTable from "../../components/admin/borrow/BorrowTable";
import BorrowSearchFilter from "../../components/admin/borrow/BorrowSearchFilter";
import BorrowCreateButton from "../../components/admin/borrow/BorrowCreateButton";
import { toast } from "react-toastify";
import { Card, CardBody } from "reactstrap";
import BorrowFormModal from "../../components/admin/borrow/BorrowFormModal";
import BorrowDetailModal from "../../components/admin/borrow/BorrowDetailModal";

function BorrowContainer() {
    const dispatch = useDispatch();
    const {
        borrowRecords = [],
        totalElements = 0,
        totalPages = 0,
        currentPage = 0,
    } = useSelector((state) => state.borrows || {});

    const [searchFilters, setSearchFilters] = useState({
        username: "",
        status: "",
    });

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState(null);

    const currentParams = { page: currentPage, size: 10, ...searchFilters };

    useEffect(() => {
        dispatch(
            actionFetchBorrowRecordPageAPI({
                page: 0,
                size: 10,
                sort: "id,desc",
            }),
        );
    }, [dispatch]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setSearchFilters((prev) => ({ ...prev, [name]: value }));
    };

    const handleSearch = () => {
        dispatch(
            actionFetchBorrowRecordPageAPI({
                page: 0,
                size: 10,
                sort: "id,desc",
                ...searchFilters,
            }),
        );
    };

    const handleResetSearch = () => {
        const emptyFilters = { username: "", status: "" };
        setSearchFilters(emptyFilters);
        dispatch(
            actionFetchBorrowRecordPageAPI({
                page: 0,
                size: 10,
                sort: "id,desc",
            }),
        );
    };

    const handlePageChange = (pageNumber) => {
        dispatch(
            actionFetchBorrowRecordPageAPI({
                page: pageNumber - 1,
                size: 10,
                sort: "id,desc",
                ...searchFilters,
            }),
        );
    };

    const handleOpenCreate = () => {
        setIsCreateModalOpen(true);
    };

    const handleViewDetail = (record) => {
        setSelectedRecord(record);
        setIsDetailModalOpen(true);
    };

    const handleCreateSubmit = async (formData) => {
        try {
            await dispatch(actionAddBorrowRecordAPI(formData, currentParams));
            setIsCreateModalOpen(false);
            toast.success("Tạo phiếu mượn thành công!");
        } catch (error) {
            toast.error("Tạo phiếu mượn thất bại. Vui lòng thử lại!");
        }
    };

    const handleUpdateSubmit = async (id, updatedData) => {
        try {
            await dispatch(
                actionUpdateBorrowRecordAPI(id, updatedData, currentParams),
            );
            setIsDetailModalOpen(false);
            toast.success("Cập nhật phiếu mượn thành công!");
        } catch (error) {
            toast.error("Cập nhật thất bại. Vui lòng thử lại!");
        }
    };

    const handleApprove = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn duyệt phiếu mượn này?")) {
            try {
                await dispatch(actionApproveBorrowRecordAPI(id, currentParams));
                toast.success("Duyệt phiếu mượn thành công!");
            } catch (error) {
                toast.error("Duyệt phiếu mượn thất bại!");
            }
        }
    };

    const handleReject = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn từ chối phiếu mượn này?")) {
            try {
                await dispatch(actionRejectBorrowRecordAPI(id, currentParams));
                toast.warn("Đã từ chối phiếu mượn!");
            } catch (error) {
                toast.error("Từ chối phiếu mượn thất bại!");
            }
        }
    };

    const handleConfirmPickup = async (id) => {
        if (window.confirm("Xác nhận độc giả đã đến nhận sách?")) {
            try {
                await dispatch(actionConfirmPickupAPI(id, currentParams));
                toast.success("Xác nhận độc giả nhận sách thành công!");
            } catch (error) {
                toast.error("Xác nhận nhận sách thất bại!");
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa phiếu mượn này?")) {
            try {
                await dispatch(actionDeleteBorrowRecordAPI(id, currentParams));
                toast.success("Xóa phiếu mượn thành công!");
            } catch (error) {
                const errorMsg =
                    typeof error === "string"
                        ? error
                        : error?.response?.data?.message ||
                          "Không thể xóa phiếu mượn này!";
                toast.error(errorMsg);
            }
        }
    };
    return (
        <Card className="border-0 shadow-sm">
            <CardBody>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">
                            Quản Lý Mượn / Trả Sách
                        </h4>
                        <span className="text-muted small">
                            Tổng cộng: <strong>{totalElements}</strong> phiếu
                            mượn
                        </span>
                    </div>
                    <BorrowCreateButton onClick={handleOpenCreate} />
                </div>

                <BorrowSearchFilter
                    filters={searchFilters}
                    onFilterChange={handleFilterChange}
                    onSearch={handleSearch}
                    onReset={handleResetSearch}
                />

                <BorrowTable
                    borrowRecords={borrowRecords}
                    onViewDetail={handleViewDetail}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onConfirmPickup={handleConfirmPickup}
                    onDelete={handleDelete}
                />

                <div className="mt-3">
                    <Pagination
                        currentPage={currentPage + 1}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>

                <BorrowFormModal
                    isOpen={isCreateModalOpen}
                    toggle={() => setIsCreateModalOpen(!isCreateModalOpen)}
                    onSubmit={handleCreateSubmit}
                />

                <BorrowDetailModal
                    isOpen={isDetailModalOpen}
                    toggle={() => setIsDetailModalOpen(!isDetailModalOpen)}
                    record={selectedRecord}
                    onUpdate={handleUpdateSubmit}
                />
            </CardBody>
        </Card>
    );
}

export default BorrowContainer;
