import React from "react";
import "./Hero.css";
export default function HeroContent(props) {
    let { tag, title, subtitle } = props;

    return (
        <div className="hero-content">
            {tag && (
                <div className="hero-badge">
                    <span className="badge-dot">•</span> {tag}
                </div>
            )}
            <h1 className="hero-title">{title}</h1>
            <p className="hero-subtitle">{subtitle}</p>
        </div>
    );
}
