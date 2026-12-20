import React, { useEffect, useState } from "react";
import FeaturedBookDetail from "../components/featured-books/FeaturedBookDetail";
import FeaturedBookList from "../components/featured-books/FeaturedBookList";
import FeaturedBookHeader from "../components/featured-books/FeaturedBookHeader";
import "./FeaturedBooksContainer.css";
import { getFeaturedBooksAPI } from "../API/BookApi";

function FeaturedBooksContainer(props) {
    const [books, setBooks] = useState([]);
    const [selectedBookId, setSelectedBookId] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeaturedBooks = async () => {
            try {
                setLoading(true);
                const response = await getFeaturedBooksAPI();
                const data = response.data || response;

                setBooks(data);
                if (data && data.length > 0) {
                    setSelectedBookId(data[0].id);
                }
            } catch (error) {
                console.error("Lỗi khi tải danh sách sách nổi bật:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedBooks();
    }, []);

    if (loading) {
        return (
            <section className="featured-books-section">
                <div className="container text-center py-5">
                    <p>Đang tải sách nổi bật...</p>
                </div>
            </section>
        );
    }

    if (!books || books.length === 0) {
        return null;
    }

    const selectedIndex = books.findIndex((book) => book.id === selectedBookId);
    const selectedBook = books[selectedIndex] || books[0];
    const currentRank = selectedIndex !== -1 ? selectedIndex + 1 : 1;

    return (
        <section className="featured-books-section">
            <div className="container">
                <FeaturedBookHeader />

                <div className="row featured-content-wrapper">
                    <div className="col-md-4">
                        <FeaturedBookList
                            books={books}
                            selectedBookId={selectedBookId}
                            onSelectBook={(id) => setSelectedBookId(id)}
                        />
                    </div>

                    <div className="col-md-8">
                        <FeaturedBookDetail
                            book={selectedBook}
                            rank={currentRank}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FeaturedBooksContainer;
