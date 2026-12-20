import React from "react";
import { Container, Row, Col } from "reactstrap";

import UserSidebarContainer from "../../../containers/UserSidebarContainer";
import UserProfileContainer from "../../../containers/UserProfileContainer";

function UserProfilePage() {
    return (
        <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
            <Container className="py-5">
                <Row>
                    <Col lg="3" md="4" className="mb-4 mb-md-0">
                        <UserSidebarContainer activeMenu="profile" />
                    </Col>

                    <Col lg="9" md="8">
                        <UserProfileContainer />
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default UserProfilePage;
