import React, { useEffect, useState } from "react";
import { Table, Spinner, Badge } from "reactstrap";
import { getTopBorrowedBooksAPI } from "../../../../API/BorrowAPI";

export default function BorrowAnalyticsTab() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopBooks = async () => {
            try {
                setLoading(true);
                const res = await getTopBorrowedBooksAPI();
                setBooks(res || []);
            } catch (error) {
                console.error("Lỗi lấy danh sách top sách mượn:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopBooks();
    }, []);

    return (
        <div className="py-2">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0 text-secondary">
                    Top 5 Sách Được Mượn Nhiều Nhất
                </h6>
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
                            <th>Tên đầu sách</th>
                            <th>Tác giả</th>
                            <th className="text-end">Số lượt mượn</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.length > 0 ? (
                            books.map((book, index) => (
                                <tr key={book.bookId || index}>
                                    <td className="fw-bold text-muted">
                                        {index + 1}
                                    </td>
                                    <td className="fw-semibold text-dark">
                                        {book.title}
                                    </td>
                                    <td className="text-secondary">
                                        {book.author}
                                    </td>
                                    <td className="text-end">
                                        <Badge
                                            color="info"
                                            pill
                                            className="px-3 py-2 fs-6"
                                        >
                                            {book.totalBorrows} lượt
                                        </Badge>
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
