import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroContainer.css";
import HeroImage from "../components/hero/HeroImage";
import HeroContent from "../components/hero/HeroContent";
import HeroActions from "../components/hero/HeroActions";
import HeroControls from "../components/hero/HeroControls";

function HeroContainer(props) {
    const [slides, setSlides] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(1);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const isAnimatingRef = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        const data = [
            {
                id: 1,
                bgImage:
                    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1600&auto=format&fit=crop",
                tag: "TIỆN LỢI - NHANH CHÓNG",
                title: "Mượn sách trực tuyến",
                subtitle:
                    "Đặt giữ sách online, nhận tại thư viện. Quản lý mượn trả dễ dàng qua tài khoản cá nhân.",
                primaryText: "Đăng ký ngay",
            },
            {
                id: 2,
                bgImage:
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop",
                tag: "ĐA DẠNG THỂ LOẠI",
                title: "Hơn 10.000 đầu sách",
                subtitle:
                    "Từ kiến trúc, nghệ thuật, thiết kế đến khoa học kỹ thuật và nhân văn.",
                primaryText: "Khám phá kho sách",
            },
        ];
        setSlides(data);
    }, []);

    if (slides.length === 0) return null;

    const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

    const onHandleNextSlide = () => {
        if (isAnimatingRef.current) return;
        isAnimatingRef.current = true;
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
    };

    const onHandlePrevSlide = () => {
        if (isAnimatingRef.current) return;
        isAnimatingRef.current = true;
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev - 1);
    };

    const handleTransitionEnd = () => {
        isAnimatingRef.current = false;

        if (currentIndex === extendedSlides.length - 1) {
            setIsTransitioning(false);
            setCurrentIndex(1);
        } else if (currentIndex === 0) {
            setIsTransitioning(false);
            setCurrentIndex(slides.length);
        }
    };

    const onHandlePrimaryClick = (slide) => {
        if (slide?.primaryText === "Đăng ký ngay") {
            navigate("/register");
        } else {
            const bookSection = document.getElementById("book-list");
            if (bookSection) {
                bookSection.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const trackStyle = {
        transform: `translateX(-${currentIndex * 100}%)`,
        transition: isTransitioning
            ? "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
            : "none",
    };

    return (
        <div className="hero-container">
            <div
                className="hero-slider-track"
                style={trackStyle}
                onTransitionEnd={handleTransitionEnd}
            >
                {extendedSlides.map((slide, index) => (
                    <div
                        className="hero-slide-item"
                        key={`${slide.id}-${index}`}
                    >
                        <HeroImage bgImage={slide.bgImage} />
                        <div className="container hero-content-layer">
                            <div className="row">
                                <div className="col-md-8 col-md-offset-2 hero-wrapper">
                                    <HeroContent
                                        tag={slide.tag}
                                        title={slide.title}
                                        subtitle={slide.subtitle}
                                    />
                                    <HeroActions
                                        primaryText={slide.primaryText}
                                        onHandlePrimaryClick={() =>
                                            onHandlePrimaryClick(slide)
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <HeroControls
                onHandlePrevSlide={onHandlePrevSlide}
                onHandleNextSlide={onHandleNextSlide}
            />
        </div>
    );
}

export default HeroContainer;
