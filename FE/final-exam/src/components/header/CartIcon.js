import React from "react";

export default function CartIcon(props) {
    const { count, onClick } = props;
    return (
        <div className="cart-icon-wrapper" onClick={onClick}>
            <span className="cart-icon">🛒</span>
            {count > 0 && <span className="cart-badge">{count}</span>}
        </div>
    );
}
