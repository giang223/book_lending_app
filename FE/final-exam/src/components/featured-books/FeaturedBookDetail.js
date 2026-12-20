import React from "react";
import "./FeaturedBooks.css";
import BorrowButton from "../common/BorrowButton";
import { Col, Row } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../redux/actions/CartAction";

function FeaturedBookDetail(props) {
    const { book, rank } = props;
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { borrowedBookIds } = useSelector(
        (state) => state.userHistory.borrowedBookIds,
    );
    if (!book) {
        return null;
    }

    const coverSrc = book.imageUrl
        ? `/img_book/${book.imageUrl}`
        : book.coverImage ||
          "https://via.placeholder.com/300x420?text=No+Cover";

    const availableCopies = book.availableCopies ?? book.stock ?? 0;
    const currentId = book.id || book.bookId;

    const isBorrowed = borrowedBookIds ? borrowedBookIds.has(currentId) : false;
    const handleBorrow = () => {
        if (isInCart) {
            dispatch(removeFromCart(currentId));
        } else {
            dispatch(addToCart({ ...book, id: currentId }));
        }
    };

    const isInCart = cartItems
        ? cartItems.some((item) => (item.id || item.bookId) === currentId)
        : false;

    return (
        <div className="book-detail-card featured-detail-card">
            <Row className="g-4 align-items-center">
                <Col lg={4} md={5} className="text-center">
                    <div className="book-cover-wrapper">
                        <img
                            src={coverSrc}
                            alt={book.title || "Book cover"}
                            className="book-cover-image"
                        />
                    </div>
                </Col>

                <Col lg={8} md={7}>
                    <div className="detail-badges-row mb-2">
                        <span className="badge-highlight">
                            ⭐ TOP {rank} SÁCH MƯỢN NHIỀU NHẤT
                        </span>
                    </div>

                    <h1 className="book-title">{book.title}</h1>
                    <p className="book-author">
                        <span className="author-icon">👤</span> Tác giả:{" "}
                        <strong>
                            {book.author || book.publisher || "Đang cập nhật"}
                        </strong>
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
                                    {book.language || "Tiếng Việt"}
                                </span>
                            </div>
                        </div>

                        <div className="info-card col-span-2">
                            <span className="info-icon">📄</span>
                            <div className="info-content">
                                <span className="info-label">Số trang</span>
                                <span className="info-value">
                                    {book.numberOfPages || book.pages
                                        ? `${book.numberOfPages || book.pages} trang`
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
                                    {book.publishDate ||
                                        book.publishYear ||
                                        "Chưa rõ"}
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
                        <h5 className="description-title">Mô tả nội dung</h5>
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
    );
}

export default FeaturedBookDetail;
