import React from "react";
import "./FeaturedBooks.css";
export default function FeaturedBookHeader() {
    return (
        <div className="featured-header text-center">
            <h2 className="featured-title">
                ⭐ SÁCH MƯỢN NỔI BẬT TRONG THÁNG ⭐
            </h2>
            <p className="featured-subtitle">
                Khám phá những tựa sách được độc giả yêu thích và mượn nhiều
                nhất trong tháng qua.
            </p>
        </div>
    );
}
