import React from "react";
import "./SearchBox.css";
export default function SearchBox(props) {
    return (
        <div className="header-search">
            <span className="search-icon">🔍</span>
            <input
                type="text"
                placeholder="Tìm kiếm sách, tác giả..."
                value={props.keyword}
                onChange={props.onInputChange}
            />
        </div>
    );
}
