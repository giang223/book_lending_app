import React from "react";
import { Button, Card, Col, Input, Row } from "reactstrap";

function UserSearchFilter(props) {
    const { filters, onFilterChange, onSearch, onReset } = props;
    return (
        <Card className="bg-light border-0 mb-4">
            <Row className="g-3">
                <Col md={3}>
                    <Input
                        name="username"
                        placeholder="Tìm theo Username..."
                        value={filters.username || ""}
                        onChange={onFilterChange}
                        onKeyDown={(e) => e.key === "Enter" && onSearch()}
                    />
                </Col>
                <Col md={3}>
                    <Input
                        name="email"
                        placeholder="Tìm theo Email..."
                        value={filters.email || ""}
                        onChange={onFilterChange}
                        onKeyDown={(e) => e.key === "Enter" && onSearch()}
                    />
                </Col>
                <Col md={3}>
                    <Input
                        name="fullName"
                        placeholder="Tìm theo Họ tên..."
                        value={filters.fullName || ""}
                        onChange={onFilterChange}
                        onKeyDown={(e) => e.key === "Enter" && onSearch()}
                    />
                </Col>
                <Col md={3} className="d-flex gap-2">
                    <Button
                        color="primary"
                        className="w-100"
                        onClick={onSearch}
                    >
                        Tìm kiếm
                    </Button>
                    <Button color="secondary" outline onClick={onReset}>
                        Đặt lại
                    </Button>
                </Col>
            </Row>
        </Card>
    );
}

export default UserSearchFilter;
