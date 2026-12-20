import React from "react";
import "./Pagination.css";

function Pagination(props) {
    const { currentPage, totalPages, onPageChange } = props;

    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const delta = 1;
        const range = [];
        const rangeWithDots = [];
        let prevPage;

        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - delta && i <= currentPage + delta)
            ) {
                range.push(i);
            }
        }

        for (let i of range) {
            if (prevPage) {
                if (i - prevPage === 2) {
                    rangeWithDots.push(prevPage + 1);
                } else if (i - prevPage > 2) {
                    rangeWithDots.push("...");
                }
            }
            rangeWithDots.push(i);
            prevPage = i;
        }

        return rangeWithDots;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="pagination-wrapper">
            <button
                className="btn-page-nav"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                <span className="nav-arrow">‹</span> Trước
            </button>

            <div className="page-numbers-group">
                {pageNumbers.map((item, index) => {
                    if (item === "...") {
                        return (
                            <span
                                key={`ellipsis-${index}`}
                                className="pagination-ellipsis"
                            >
                                ...
                            </span>
                        );
                    }
                    return (
                        <button
                            key={item}
                            className={`btn-page-number ${item === currentPage ? "active" : ""}`}
                            onClick={() => onPageChange(item)}
                        >
                            {item}
                        </button>
                    );
                })}
            </div>

            <button
                className="btn-page-nav"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Sau <span className="nav-arrow">›</span>
            </button>
        </div>
    );
}

export default Pagination;
