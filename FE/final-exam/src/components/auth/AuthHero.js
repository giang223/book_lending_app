import React from "react";
import { Link } from "react-router-dom";
import "./AuthHero.css";

export default function AuthHero() {
    return (
        <div className="auth-hero-card">
            <div className="auth-hero-overlay"></div>
            <div className="auth-hero-content">
                <div>
                    <Link to="/" className="d-inline-block">
                        <img
                            src="logo.svg"
                            alt="Logo"
                            className="auth-hero-logo"
                            onError={(e) => {
                                e.target.style.display = "none";
                            }}
                        />
                    </Link>
                </div>

                <div>
                    <h1 className="auth-hero-title">
                        Khám phá thế giới <br />
                        tri thức bạn yêu thích
                    </h1>
                    <p className="auth-hero-subtitle">
                        Tra cứu sách online và quản lý mượn trả dễ dàng.
                    </p>
                </div>
            </div>
        </div>
    );
}
