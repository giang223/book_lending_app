import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import BookGrid from "../components/book-list/BookGrid";
import Pagination from "../components/common/Pagination";
import "./BookListContainer.css";
import { getBooksPageAPI } from "../API/BookApi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/actions/CartAction";
import { fetchBorrowHistoryAPI } from "../redux/actions/UserHistoryAction";

const ITEMS_PER_PAGE = 8;

function BookListContainer() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchTerm = searchParams.get("search") || "";
    const currentPage = parseInt(searchParams.get("page") || "1", 10);

    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    const borrowedBookIds = useSelector(
        (state) => state.userHistory.borrowedBookIds,
    );

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            dispatch(fetchBorrowHistoryAPI());
        }
    }, [dispatch]);
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);
                setError(null);

                const pageForBE = currentPage - 1;

                const booksData = await getBooksPageAPI({
                    page: pageForBE,
                    size: ITEMS_PER_PAGE,
                    search: searchTerm,
                });

                setBooks(booksData?.content || []);
                setTotalPages(booksData?.totalPages || 1);
            } catch (err) {
                setError("Không thể tải danh sách sách từ hệ thống.");
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, [currentPage, searchTerm]);

    const handlePageChange = (pageNumber) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("page", pageNumber);
        setSearchParams(newParams);
    };

    const handleBorrowBook = (bookId) => {
        const selectedBook = books.find((b) => b.id === bookId);
        if (!selectedBook) return;

        const isInCart = cartItems.some((item) => item.id === bookId);
        if (isInCart) {
            dispatch(removeFromCart(bookId));
        } else {
            dispatch(addToCart(selectedBook));
        }
    };

    return (
        <section className="book-list-section" id="book-list">
            <div className="container">
                <div className="row">
                    <div className="col-xs-8 col-sm-8 col-md-8 col-lg-8 col-md-offset-2 book-list-wrapper">
                        {loading ? (
                            <div className="empty-search-box">
                                Đang tải danh sách sách...
                            </div>
                        ) : error ? (
                            <div className="empty-search-box status-error">
                                {error}
                            </div>
                        ) : (
                            <>
                                <BookGrid
                                    books={books}
                                    onBorrowBook={handleBorrowBook}
                                    cartItems={cartItems}
                                    borrowedBookIds={borrowedBookIds}
                                />
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default BookListContainer;
