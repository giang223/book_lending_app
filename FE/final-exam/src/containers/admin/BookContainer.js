import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, CardBody } from "reactstrap";
import {
    actionAddBookAPI,
    actionDeleteBookAPI,
    actionFetchBookPageAPI,
    actionUpdateBookAPI,
} from "../../redux/actions/BookAction";
import BookCreateButton from "../../components/admin/book/BookCreateButton";
import BookSearchFilter from "../../components/admin/book/BookSearchFilter";
import BookTable from "../../components/admin/book/BookTable";
import BookFormModal from "../../components/admin/book/BookFormModal";
import Pagination from "../../components/common/Pagination";
import { toast } from "react-toastify";

export default function BookContainer() {
    const dispatch = useDispatch();
    const {
        books = [],
        totalElements = 0,
        totalPages = 0,
        currentPage = 0,
    } = useSelector((state) => state.book || {});

    const [searchFilters, setSearchFilters] = useState({
        title: "",
        author: "",
        isbn: "",
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState(null);

    const currentParams = { page: currentPage, size: 10, ...searchFilters };

    useEffect(() => {
        dispatch(actionFetchBookPageAPI({ page: 0, size: 10 }));
    }, [dispatch]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setSearchFilters((prev) => ({ ...prev, [name]: value }));
    };

    const handleSearch = () => {
        dispatch(
            actionFetchBookPageAPI({ page: 0, size: 10, ...searchFilters }),
        );
    };

    const handleResetSearch = () => {
        const emptyFilters = { title: "", author: "", isbn: "" };
        setSearchFilters(emptyFilters);
        dispatch(actionFetchBookPageAPI({ page: 0, size: 10 }));
    };

    const handlePageChange = (pageNumber) => {
        dispatch(
            actionFetchBookPageAPI({
                page: pageNumber - 1,
                size: 10,
                ...searchFilters,
            }),
        );
    };

    const handleOpenAdd = () => {
        setSelectedBook(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (book) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa cuốn sách này?")) {
            try {
                await dispatch(actionDeleteBookAPI(id, currentParams));
                toast.success("Xóa sách thành công!");
            } catch (error) {
                const errorMsg =
                    typeof error === "string"
                        ? error
                        : error?.response?.data?.message ||
                          "Không thể xóa sách này!";
                toast.error(errorMsg);
            }
        }
    };

    const handleSubmitForm = async (formData) => {
        try {
            if (selectedBook) {
                await dispatch(
                    actionUpdateBookAPI(
                        selectedBook.id,
                        formData,
                        currentParams,
                    ),
                );
                toast.success("Cập nhật thông tin sách thành công!");
            } else {
                await dispatch(actionAddBookAPI(formData, currentParams));
                toast.success("Thêm sách mới thành công!");
            }
            setIsModalOpen(false);
        } catch (error) {
            const errorMsg =
                typeof error === "string"
                    ? error
                    : error?.response?.data?.message ||
                      (selectedBook
                          ? "Cập nhật sách thất bại!"
                          : "Thêm sách thất bại!");
            toast.error(errorMsg);
        }
    };

    return (
        <Card className="border-0 shadow-sm">
            <CardBody>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">Quản Lý Sách</h4>
                        <span className="text-muted small">
                            Tổng cộng: <strong>{totalElements}</strong> đầu sách
                        </span>
                    </div>
                    <BookCreateButton onClick={handleOpenAdd} />
                </div>

                <BookSearchFilter
                    filters={searchFilters}
                    onFilterChange={handleFilterChange}
                    onSearch={handleSearch}
                    onReset={handleResetSearch}
                />

                <BookTable
                    books={books}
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

                <BookFormModal
                    isOpen={isModalOpen}
                    toggle={() => setIsModalOpen(!isModalOpen)}
                    onSubmit={handleSubmitForm}
                    initialData={selectedBook}
                />
            </CardBody>
        </Card>
    );
}
