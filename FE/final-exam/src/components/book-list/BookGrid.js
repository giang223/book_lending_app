import React from "react";
import BookCard from "./BookCard";
import "./BookList.css";

function BookGrid(props) {
    const {
        books,
        onBorrowBook,
        cartItems = [],
        borrowedBookIds = new Set(),
    } = props;

    if (!books || books.length === 0) {
        return (
            <div className="no-books-found">
                <p>Không tìm thấy sách nào phù hợp với từ khóa tìm kiếm.</p>
            </div>
        );
    }

    return (
        <div className="book-grid-rows">
            {books.map((book) => {
                const isInCart = cartItems.some((item) => item.id === book.id);
                const isBorrowed = borrowedBookIds.has(book.id);

                return (
                    <BookCard
                        key={book.id}
                        book={book}
                        onBorrow={onBorrowBook}
                        isInCart={isInCart}
                        isBorrowed={isBorrowed}
                    />
                );
            })}
        </div>
    );
}

export default BookGrid;
