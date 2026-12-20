import React from "react";
import RegisterForm from "../../components/auth/RegisterForm";
import AuthHero from "../../components/auth/AuthHero";
import { Col, Row } from "reactstrap";
import "./RegisterPage.css";

export default function RegisterPage() {
    return (
        <div className="register-page-wrapper">
            <Row className="align-items-center g-5">
                <Col lg={7} md={6} className="d-none d-md-block">
                    <AuthHero />
                </Col>
                <Col lg={5} md={6} xs={12}>
                    <RegisterForm />
                </Col>
            </Row>
        </div>
    );
}
