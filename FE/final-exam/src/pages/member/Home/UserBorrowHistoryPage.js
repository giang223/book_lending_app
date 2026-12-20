import React from "react";
import { Col, Container, Row } from "reactstrap";
import BorrowHistoryContainer from "../../../containers/BorrowHistoryContainer";
import UserSidebarContainer from "../../../containers/UserSidebarContainer";

function UserBorrowHistoryPage() {
    return (
        <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
            <Container className="py-5">
                <Row>
                    <Col lg="3" md="4" className="mb-4 mb-md-0">
                        <UserSidebarContainer activeMenu="borrow" />
                    </Col>

                    <Col lg="9" md="8">
                        <BorrowHistoryContainer />
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default UserBorrowHistoryPage;
