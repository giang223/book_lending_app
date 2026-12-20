import React from "react";
import FeaturedBookItem from "./FeaturedBookItem";
import "./FeaturedBooks.css";
export default function FeaturedBookList(props) {
    const { books, selectedBookId, onSelectBook } = props;

    return (
        <div className="featured-left-sidebar">
            <div className="featured-list-group">
                {books.map((book, index) => (
                    <FeaturedBookItem
                        key={book.id}
                        book={book}
                        rank={index + 1}
                        isActive={book.id === selectedBookId}
                        onSelectBook={onSelectBook}
                    />
                ))}
            </div>
        </div>
    );
}
