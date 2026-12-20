import React from "react";
import "./Hero.css";
function HeroActions(props) {
    let { primaryText, onHandlePrimaryClick } = props;

    let handlePrimaryClick = () => {
        if (onHandlePrimaryClick) {
            onHandlePrimaryClick();
        }
    };

    return (
        <div className="hero-actions">
            <button className="btn-hero-primary" onClick={handlePrimaryClick}>
                {primaryText} <span className="btn-arrow">&rarr;</span>
            </button>
        </div>
    );
}

export default HeroActions;
