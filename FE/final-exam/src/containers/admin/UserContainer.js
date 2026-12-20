import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    actionAddUserAPI,
    actionDeleteUserAPI,
    actionFetchUserPageAPI,
    actionUpdateUserAPI,
} from "../../redux/actions/UserAction";

import UserSearchFilter from "../../components/admin/user/UserSearchFilter";
import UserCreateButton from "../../components/admin/user/UserCreateButton";
import UserTable from "../../components/admin/user/UserTable";
import UserFormModal from "../../components/admin/user/UserFormModal";
import Pagination from "../../components/common/Pagination";
import { Card, CardBody } from "reactstrap";
import { toast } from "react-toastify";

function UserContainer() {
    const dispatch = useDispatch();
    const {
        users = [],
        totalElements = 0,
        totalPages = 0,
        currentPage = 0,
    } = useSelector((state) => state.user || {});

    const [searchFilters, setSearchFilters] = useState({
        username: "",
        fullName: "",
        email: "",
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const currentParams = { page: currentPage, size: 10, ...searchFilters };

    useEffect(() => {
        dispatch(actionFetchUserPageAPI({ page: 0, size: 10 }));
    }, [dispatch]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setSearchFilters((prev) => ({ ...prev, [name]: value }));
    };

    const handleSearch = () => {
        dispatch(
            actionFetchUserPageAPI({ page: 0, size: 10, ...searchFilters }),
        );
    };

    const handleResetSearch = () => {
        const emptyFilters = { username: "", fullName: "", email: "" };
        setSearchFilters(emptyFilters);
        dispatch(actionFetchUserPageAPI({ page: 0, size: 10 }));
    };

    const handlePageChange = (pageNumber) => {
        dispatch(
            actionFetchUserPageAPI({
                page: pageNumber - 1,
                size: 10,
                ...searchFilters,
            }),
        );
    };

    const handleOpenAdd = () => {
        setSelectedUser(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (user) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
            try {
                await dispatch(actionDeleteUserAPI(id, currentParams));
                toast.success("Xóa người dùng thành công!");
            } catch (error) {
                const errorMsg =
                    typeof error === "string"
                        ? error
                        : error?.response?.data?.message ||
                          "Không thể xóa người dùng này!";
                toast.error(errorMsg);
            }
        }
    };

    const handleSubmitForm = async (formData) => {
        try {
            if (selectedUser) {
                await dispatch(
                    actionUpdateUserAPI(
                        selectedUser.id,
                        formData,
                        currentParams,
                    ),
                );
                toast.success("Cập nhật thông tin người dùng thành công!");
            } else {
                await dispatch(actionAddUserAPI(formData, currentParams));
                toast.success("Thêm người dùng mới thành công!");
            }
            setIsModalOpen(false);
        } catch (error) {
            const errorMsg =
                typeof error === "string"
                    ? error
                    : error?.response?.data?.message ||
                      (selectedUser
                          ? "Cập nhật người dùng thất bại!"
                          : "Thêm người dùng thất bại!");
            toast.error(errorMsg);
        }
    };
    return (
        <Card className="border-0 shadow-sm">
            <CardBody>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">Quản Lý Người Dùng</h4>
                        <span className="text-muted small">
                            Tổng cộng: <strong>{totalElements}</strong> người
                            dùng
                        </span>
                    </div>
                    <UserCreateButton onClick={handleOpenAdd} />
                </div>

                <UserSearchFilter
                    filters={searchFilters}
                    onFilterChange={handleFilterChange}
                    onSearch={handleSearch}
                    onReset={handleResetSearch}
                />

                <UserTable
                    users={users}
                    onEdit={handleOpenEdit}
                    onDelete={handleDelete}
                />

                <div className="mt-3">
                    <Pagination
                        currentPage={currentPage + 1}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>

                <UserFormModal
                    isOpen={isModalOpen}
                    toggle={() => setIsModalOpen(!isModalOpen)}
                    onSubmit={handleSubmitForm}
                    initialData={selectedUser}
                />
            </CardBody>
        </Card>
    );
}

export default UserContainer;
