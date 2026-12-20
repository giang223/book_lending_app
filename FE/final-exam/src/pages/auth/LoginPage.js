import React from "react";
import { Container, Row, Col } from "reactstrap";
import "./LoginPage.css";
import AuthHero from "../../components/auth/AuthHero";
import LoginForm from "../../components/auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="login-page-wrapper">
            <Container>
                <Row className="align-items-center g-5">
                    <Col lg={7} md={6} className="d-none d-md-block">
                        <AuthHero />
                    </Col>
                    <Col lg={5} md={6} xs={12}>
                        <LoginForm />
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
