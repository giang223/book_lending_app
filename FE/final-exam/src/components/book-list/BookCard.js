import React from "react";
import "./BookList.css";
import { useNavigate } from "react-router-dom";
import BorrowButton from "../common/BorrowButton";

function BookCard(props) {
    const { book, onBorrow, isBorrowed, isInCart } = props;
    const navigate = useNavigate();
    const isOutOfStock = book.availableCopies <= 0;

    const handleCardClick = () => {
        navigate(`/books/${book.id}`);
    };

    return (
        <div
            className="book-card-item"
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
        >
            <div className="book-cover-box">
                <img
                    src={
                        book.imageUrl
                            ? `/img_book/${book.imageUrl}`
                            : "https://via.placeholder.com/200x280?text=No+Cover"
                    }
                    alt={book.title || book.imageUrl}
                    className="book-cover-img"
                />
                {isOutOfStock && (
                    <span className="out-of-stock-badge">Hết sách</span>
                )}
            </div>

            <div className="book-card-body">
                <h3 className="book-card-title" title={book.title}>
                    {book.title}
                </h3>

                <div className="book-info-group">
                    <p className="book-info-text">👤 {book.author}</p>
                    <p className="book-info-text">
                        📖 Còn lại: {book.availableCopies ?? 0}
                    </p>
                </div>

                <BorrowButton
                    book={book}
                    isBorrowed={isBorrowed}
                    isInCart={isInCart}
                    onBorrow={() => onBorrow(book.id)}
                />
            </div>
        </div>
    );
}

export default BookCard;
