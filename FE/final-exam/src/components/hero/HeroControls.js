import React from "react";
import { Button } from "reactstrap";
import "./Hero.css";

function HeroControls(props) {
    let { onHandlePrevSlide, onHandleNextSlide } = props;

    let handlePrev = () => {
        if (onHandlePrevSlide) {
            onHandlePrevSlide();
        }
    };

    let handleNext = () => {
        if (onHandleNextSlide) {
            onHandleNextSlide();
        }
    };

    return (
        <div className="hero-controls">
            <Button className="btn-hero-control btn-prev" onClick={handlePrev}>
                &#10094;
            </Button>
            <Button className="btn-hero-control btn-next" onClick={handleNext}>
                &#10095;
            </Button>
        </div>
    );
}

export default HeroControls;
