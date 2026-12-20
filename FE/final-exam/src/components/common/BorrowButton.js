import React from "react";
import { Button } from "reactstrap";
import "./BorrowButton.css";
function BorrowButton(props) {
    const {
        book,
        isBorrowed = false,
        isInCart = false,
        onBorrow,
        className = "",
        fullWidth = false,
    } = props;

    if (!book) return null;
    const isOutOfStock = (book.availableCopies ?? 0) <= 0;

    const getButtonText = () => {
        if (isBorrowed) return "Đang mượn";
        if (isInCart) return "Đã thêm vào giỏ hàng";
        if (isOutOfStock) return "Hết sách";
        return "📖 Đặt mượn sách";
    };

    const getButtonClass = () => {
        let baseClass = "btn-borrow-card";
        if (isBorrowed) baseClass += " btn-borrowed";
        else if (isInCart) baseClass += " btn-in-cart";
        else if (isOutOfStock) baseClass += " btn-out";

        return `${baseClass} ${className}`.trim();
    };

    const handleClick = (e) => {
        e.stopPropagation();
        if (onBorrow && !isBorrowed && !isOutOfStock) {
            onBorrow(book);
        }
    };

    return (
        <Button
            className={`${getButtonClass()} ${fullWidth ? "w-100" : ""}`}
            disabled={isBorrowed || isOutOfStock}
            onClick={handleClick}
        >
            {getButtonText()}
        </Button>
    );
}

export default BorrowButton;
