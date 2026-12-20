import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookAPI } from "../API/BookApi";
import { Container, Row, Col, Button } from "reactstrap";
import "./BookDetailContainer.css";
import BorrowButton from "../components/common/BorrowButton";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/actions/CartAction";

function BookDetailContainer() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { borrowedBookIds } = useSelector(
        (state) => state.userHistory.borrowedBookIds,
    );
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        getBookAPI(id)
            .then((res) => {
                const data = res?.data || res;
                setBook(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Lỗi khi tải chi tiết sách:", err);
                setError("Không thể tải thông tin cuốn sách này!");
                setLoading(false);
            });
    }, [id]);

    const handleBack = () => {
        navigate(-1);
    };

    if (loading) {
        return (
            <div className="book-detail-state-box">
                <div className="spinner"></div>
                <p>Đang tải dữ liệu sách...</p>
            </div>
        );
    }

    if (error || !book) {
        return (
            <div className="book-detail-state-box">
                <p className="error-message">
                    {error || "Không tìm thấy dữ liệu!"}
                </p>
                <Button color="secondary" onClick={handleBack}>
                    &larr; Quay lại danh sách
                </Button>
            </div>
        );
    }

    const coverSrc = book.imageUrl
        ? `/img_book/${book.imageUrl}`
        : "https://via.placeholder.com/300x420?text=No+Cover";

    const availableCopies = book.availableCopies ?? 0;
    const currentId = book.id || book.bookId;

    const isInCart = cartItems.some(
        (item) => (item.id || item.bookId) === currentId,
    );

    const isBorrowed = borrowedBookIds ? borrowedBookIds.has(currentId) : false;

    const handleBorrow = () => {
        if (isInCart) {
            dispatch(removeFromCart(currentId));
        } else {
            dispatch(addToCart({ ...book, id: currentId }));
        }
    };

    return (
        <Container className="book-detail-wrapper my-5">
            <div className="book-detail-card">
                <Row className="g-4 align-items-center">
                    <Col lg={4} md={5} className="text-start">
                        <Button
                            color="link"
                            className="btn-back-above-cover text-decoration-underline p-0 mb-3"
                            onClick={handleBack}
                        >
                            &larr; Quay lại
                        </Button>

                        <div className="book-cover-wrapper">
                            <img
                                src={coverSrc}
                                alt={book.title || "Book cover"}
                                className="book-cover-image"
                            />
                        </div>
                    </Col>

                    <Col lg={8} md={7}>
                        <h1 className="book-title">{book.title}</h1>
                        <p className="book-author">
                            <span className="author-icon">👤</span> Tác giả:{" "}
                            <strong>{book.author || "Đang cập nhật"}</strong>
                        </p>

                        <div className="info-grid">
                            <div className="info-card col-span-2">
                                <span className="info-icon">📖</span>
                                <div className="info-content">
                                    <span className="info-label">ISBN</span>
                                    <span className="info-value">
                                        {book.isbn || "N/A"}
                                    </span>
                                </div>
                            </div>

                            <div className="info-card col-span-2">
                                <span className="info-icon">🌐</span>
                                <div className="info-content">
                                    <span className="info-label">Ngôn ngữ</span>
                                    <span className="info-value">
                                        {book.language || "English"}
                                    </span>
                                </div>
                            </div>

                            <div className="info-card col-span-2">
                                <span className="info-icon">📄</span>
                                <div className="info-content">
                                    <span className="info-label">Số trang</span>
                                    <span className="info-value">
                                        {book.numberOfPages
                                            ? `${book.numberOfPages} trang`
                                            : "N/A"}
                                    </span>
                                </div>
                            </div>

                            <div className="info-card col-span-3">
                                <span className="info-icon">📅</span>
                                <div className="info-content">
                                    <span className="info-label">
                                        Ngày xuất bản
                                    </span>
                                    <span className="info-value">
                                        {book.publishDate || "Chưa rõ"}
                                    </span>
                                </div>
                            </div>

                            <div className="info-card col-span-3">
                                <span className="info-icon">📦</span>
                                <div className="info-content">
                                    <span className="info-label">
                                        Tình trạng kho
                                    </span>
                                    <span className="info-value status-value">
                                        <span
                                            className={
                                                availableCopies > 0
                                                    ? "text-success fw-bold"
                                                    : "text-danger fw-bold"
                                            }
                                        >
                                            {availableCopies > 0
                                                ? `${availableCopies} quyển sẵn có`
                                                : "Hết sách"}
                                        </span>
                                        {availableCopies > 0 && (
                                            <span className="status-dot"></span>
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="book-description-box">
                            <h5 className="description-title">
                                Mô tả nội dung
                            </h5>
                            <p className="description-text">
                                {book.description ||
                                    "Chưa có thông tin mô tả cho cuốn sách này."}
                            </p>
                        </div>

                        <div className="action-section mt-4">
                            <BorrowButton
                                book={book}
                                isBorrowed={isBorrowed}
                                isInCart={isInCart}
                                onBorrow={handleBorrow}
                                fullWidth={true}
                            />
                        </div>
                    </Col>
                </Row>
            </div>
        </Container>
    );
}

export default BookDetailContainer;
