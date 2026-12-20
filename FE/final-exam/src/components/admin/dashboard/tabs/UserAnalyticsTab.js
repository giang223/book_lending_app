import React, { useEffect, useState } from "react";
import { Table, ButtonGroup, Button, Spinner } from "reactstrap";
import { getTopBorrowersAPI } from "../../../../API/BorrowAPI";

export default function UserAnalyticsTab() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState("desc");

    useEffect(() => {
        const fetchTopBorrowers = async () => {
            try {
                setLoading(true);
                const res = await getTopBorrowersAPI();
                setUsers(res || []);
            } catch (error) {
                console.error("Lỗi khi lấy danh sách top mượn sách:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopBorrowers();
    }, []);

    const sortedUsers = [...users].sort((a, b) => {
        return sortOrder === "desc"
            ? b.totalBorrows - a.totalBorrows
            : a.totalBorrows - b.totalBorrows;
    });

    return (
        <div className="py-2">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0 text-secondary">
                    Danh sách người dùng mượn sách
                </h6>
                <ButtonGroup size="sm">
                    <Button
                        color={
                            sortOrder === "desc"
                                ? "primary"
                                : "outline-secondary"
                        }
                        onClick={() => setSortOrder("desc")}
                    >
                        Nhiều nhất ↓
                    </Button>
                    <Button
                        color={
                            sortOrder === "asc"
                                ? "primary"
                                : "outline-secondary"
                        }
                        onClick={() => setSortOrder("asc")}
                    >
                        Ít nhất ↑
                    </Button>
                </ButtonGroup>
            </div>

            {loading ? (
                <div className="text-center py-4">
                    <Spinner size="sm" color="primary" />
                    <span className="ms-2 text-muted">Đang tải dữ liệu...</span>
                </div>
            ) : (
                <Table
                    hover
                    responsive
                    borderless
                    className="align-middle mb-0"
                >
                    <thead className="table-light">
                        <tr>
                            <th style={{ width: "60px" }}>#</th>
                            <th>Tên đăng nhập</th>
                            <th>Họ và tên</th>
                            <th className="text-end">Tổng số mượn</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedUsers.length > 0 ? (
                            sortedUsers.map((user, index) => (
                                <tr key={user.userId || index}>
                                    <td className="fw-bold text-muted">
                                        {index + 1}
                                    </td>
                                    <td className="fw-semibold text-dark">
                                        @{user.username}
                                    </td>
                                    <td className="text-primary fw-medium">
                                        {user.fullName}
                                    </td>
                                    <td className="text-end fw-bold text-success">
                                        {user.totalBorrows} quyển
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center text-muted py-3"
                                >
                                    Chưa có dữ liệu mượn sách.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            )}
        </div>
    );
}
