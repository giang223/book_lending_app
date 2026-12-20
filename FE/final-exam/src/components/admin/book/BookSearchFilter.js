import React from "react";
import { Button, Card, CardBody, Col, Input, Row } from "reactstrap";

function BookSearchFilter(props) {
    const { filters, onFilterChange, onSearch, onReset } = props;
    return (
        <Card className="bg-light border-0 mb-4">
            <CardBody>
                <Row className="g-3">
                    <Col md={3}>
                        <Input
                            name="title"
                            placeholder="Tìm theo tên sách (Title)..."
                            value={filters.title}
                            onChange={onFilterChange}
                            onKeyDown={(e) => e.key === "Enter" && onSearch()}
                        />
                    </Col>
                    <Col md={3}>
                        <Input
                            name="author"
                            placeholder="Tìm theo tác giả (Author)..."
                            value={filters.author}
                            onChange={onFilterChange}
                            onKeyDown={(e) => e.key === "Enter" && onSearch()}
                        />
                    </Col>
                    <Col md={3}>
                        <Input
                            name="isbn"
                            placeholder="Tìm theo mã ISBN..."
                            value={filters.isbn}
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
            </CardBody>
        </Card>
    );
}

export default BookSearchFilter;
