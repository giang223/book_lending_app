import React from "react";
import { Table, Button, Badge } from "reactstrap";

const img_book = "/img_book/";

export default function BookTable({ books = [], onEdit, onDelete }) {
    return (
        <Table responsive bordered hover align="middle" className="text-center">
            <thead className="table-light">
                <tr>
                    <th>ID</th>
                    <th>Ảnh bìa</th>
                    <th>ISBN</th>
                    <th>Tên sách</th>
                    <th>Tác giả</th>
                    <th>Tổng số lượng</th>
                    <th>Sẵn có</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                {books.length === 0 ? (
                    <tr>
                        <td colSpan="8" className="text-center text-muted py-4">
                            Không tìm thấy dữ liệu sách
                        </td>
                    </tr>
                ) : (
                    books.map((book) => (
                        <tr key={book.id}>
                            <td className="fw-bold">#{book.id}</td>
                            <td>
                                {book.imageUrl ? (
                                    <img
                                        src={`${img_book}${book.imageUrl}`}
                                        alt={book.title}
                                        style={{
                                            width: "50px",
                                            height: "70px",
                                            objectFit: "cover",
                                            borderRadius: "4px",
                                            border: "1px solid #dee2e6",
                                        }}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src =
                                                "https://via.placeholder.com/50x70?text=No+Img";
                                        }}
                                    />
                                ) : (
                                    <span className="text-muted small">
                                        Chưa có ảnh
                                    </span>
                                )}
                            </td>
                            <td>
                                <code>{book.isbn}</code>
                            </td>
                            <td className="fw-semibold text-start">
                                {book.title}
                            </td>
                            <td className="text-start">{book.author}</td>
                            <td>
                                <Badge color="secondary" pill>
                                    {book.totalCopies ?? 0}
                                </Badge>
                            </td>
                            <td>
                                <Badge
                                    color={
                                        (book.availableCopies ?? 0) > 0
                                            ? "success"
                                            : "danger"
                                    }
                                    pill
                                >
                                    {book.availableCopies ?? 0}
                                </Badge>
                            </td>
                            <td>
                                <div className="d-flex justify-content-center gap-2">
                                    <Button
                                        color="warning"
                                        size="sm"
                                        onClick={() => onEdit(book)}
                                    >
                                        Sửa
                                    </Button>
                                    <Button
                                        color="danger"
                                        size="sm"
                                        onClick={() => onDelete(book.id)}
                                    >
                                        Xóa
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </Table>
    );
}
