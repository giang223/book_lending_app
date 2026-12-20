import React from "react";
import "./Hero.css";

function HeroImage(props) {
    let { bgImage } = props;

    let imageStyle = {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url("${bgImage}")`,
    };

    return <div className="hero-bg-overlay" style={imageStyle}></div>;
}

export default HeroImage;
