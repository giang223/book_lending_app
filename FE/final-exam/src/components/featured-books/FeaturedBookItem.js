import React from "react";
import "./FeaturedBooks.css";
export default function FeaturedBookItem(props) {
    const { book, rank, isActive, onSelectBook } = props;

    return (
        <div>
            <div
                className={`featured-item ${isActive ? "active" : ""}`}
                onClick={() => onSelectBook(book.id)}
            >
                <div className={`rank-badge rank-${rank}`}>{rank}</div>
                <div className="featured-item-thumb">
                    <img
                        src={
                            book.imageUrl
                                ? `/img_book/${book.imageUrl}`
                                : "https://via.placeholder.com/200x280?text=No+Cover"
                        }
                        alt={book.title || book.imageUrl}
                        className="book-cover-img"
                    />
                </div>
                <div className="featured-item-info">
                    <h4 className="featured-item-title">{book.title}</h4>
                    <p className="featured-item-author">👤 {book.author}</p>
                </div>
            </div>
        </div>
    );
}
