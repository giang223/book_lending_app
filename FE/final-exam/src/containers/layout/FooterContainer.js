import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import "./FooterContainer.css";

function FooterContainer() {
    return (
        <footer className="app-footer">
            <Container>
                <Row className="gy-4">
                    <Col lg="4" md="6">
                        <div className="footer-brand d-flex align-items-center mb-3">
                            <div className="brand-icon me-2">📚</div>
                            <h4 className="m-0 text-white font-weight-bold">
                                Thư Viện
                            </h4>
                        </div>
                        <p className="footer-desc">
                            Hệ thống quản lý thư viện hiện đại, cung cấp dịch vụ
                            mượn sách trực tuyến và quản lý tài liệu hiệu quả.
                            Giúp bạn tiếp cận với kho tàng tri thức một cách dễ
                            dàng.
                        </p>
                    </Col>

                    <Col lg="3" md="6">
                        <h5 className="footer-title">Liên kết nhanh</h5>
                        <div className="title-underline mb-3"></div>
                        <ul className="list-unstyled footer-links">
                            <li>
                                <Link to="/">→ Trang chủ</Link>
                            </li>
                            <li>
                                <Link to="/books">→ Danh mục sách</Link>
                            </li>
                            <li>
                                <Link to="/rules">→ Quy định mượn sách</Link>
                            </li>
                            <li>
                                <Link to="/contact">→ Liên hệ</Link>
                            </li>
                        </ul>
                    </Col>

                    <Col lg="5" md="12">
                        <h5 className="footer-title">Liên hệ</h5>
                        <div className="title-underline mb-3"></div>
                        <ul className="list-unstyled footer-contact">
                            <li>
                                <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                                <span>Tp Hà Nội</span>
                            </li>
                            <li>
                                <i className="bi bi-telephone-fill text-primary me-2"></i>
                                <span>0123456789</span>
                            </li>
                            <li>
                                <i className="bi bi-envelope-fill text-secondary me-2"></i>
                                <span>testgmail@gmail.com</span>
                            </li>
                            <li>
                                <i className="bi bi-clock-fill text-warning me-2"></i>
                                <span>Thứ 2 - Thứ 7: 8:00 - 19:00</span>
                            </li>
                        </ul>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default FooterContainer;
