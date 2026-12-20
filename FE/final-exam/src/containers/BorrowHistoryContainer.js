import React, { useEffect, useState } from "react";
import {
    cancelBorrowRequestAPI,
    getUserBorrowHistoryAPI,
} from "../API/BorrowAPI";
import { Alert, Card, CardBody, Container, Spinner } from "reactstrap";
import BorrowRecordTable from "../components/borrow/BorrowRecordTable";
import Pagination from "../components/common/Pagination";
import { toast } from "react-toastify";

const PAGE_SIZE = 5;

function BorrowHistoryContainer() {
    const [records, setRecords] = useState([]);
    const [totalPages, setTotalPages] = useState(1);

    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchBorrowHistory(currentPage, PAGE_SIZE);
    }, [currentPage]);

    const fetchBorrowHistory = (page, pageSize) => {
        setLoading(true);
        setError(null);

        const pageForBE = page - 1;

        getUserBorrowHistoryAPI(pageForBE, pageSize)
            .then((response) => {
                const data = response.data || response;
                setRecords(data.content || []);
                setTotalPages(data.totalPages || 1);
            })
            .catch((err) => {
                setError(
                    "Không thể tải danh sách lịch sử mượn sách. Vui lòng thử lại sau.",
                );
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const handleCancelBorrow = async (borrowId) => {
        if (
            !window.confirm(
                `Bạn có chắc chắn muốn hủy phiếu mượn #${borrowId}?`,
            )
        ) {
            return;
        }

        try {
            const message = await cancelBorrowRequestAPI(borrowId);
            toast.success(message);
            fetchBorrowHistory(currentPage, PAGE_SIZE);
        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||
                err.response?.data ||
                "Hủy phiếu mượn thất bại. Vui lòng thử lại!";
            toast.error(errorMsg);
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    return (
        <Container>
            <h3 className="borrow-history-title">Lịch sử mượn sách</h3>
            <Card>
                <CardBody>
                    {loading && (
                        <div className="loading-spinner-wrapper">
                            <Spinner
                                color="primary"
                                style={{ width: "3rem", height: "3rem" }}
                            />
                        </div>
                    )}
                    {error && (
                        <Alert color="danger" className="status-error">
                            {error}
                        </Alert>
                    )}
                    {!loading && !error && (
                        <>
                            <BorrowRecordTable
                                records={records}
                                onCancelRecord={handleCancelBorrow}
                            />
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </>
                    )}
                </CardBody>
            </Card>
        </Container>
    );
}

export default BorrowHistoryContainer;
