import React from "react";
import { Button, Col, FormGroup, Input, Label, Row } from "reactstrap";

function BorrowSearchFilter(props) {
    const { filters, onFilterChange, onSearch, onReset } = props;

    return (
        <Row className="mb-3">
            <Col md={4}>
                <FormGroup>
                    <Label className="fw-semibold">Username độc giả</Label>
                    <Input
                        type="text"
                        name="username"
                        value={filters.username || ""}
                        onChange={onFilterChange}
                        placeholder="Nhập username độc giả..."
                    />
                </FormGroup>
            </Col>

            <Col md={4}>
                <FormGroup>
                    <Label className="fw-semibold">Trạng thái phiếu</Label>
                    <Input
                        type="select"
                        name="status"
                        value={filters.status || ""}
                        onChange={onFilterChange}
                    >
                        <option value="">-- Tất cả trạng thái --</option>
                        <option value="PENDING">Chờ duyệt</option>
                        <option value="APPROVED">Đã duyệt</option>
                        <option value="BORROWED">Đang mượn</option>
                        <option value="RETURNED">Đã trả</option>
                        <option value="REJECTED">Bị từ chối</option>
                        <option value="CANCELLED">Đã hủy</option>
                    </Input>
                </FormGroup>
            </Col>

            <Col md={4} className="d-flex align-items-end mb-3">
                <Button color="primary" className="me-2" onClick={onSearch}>
                    Tìm kiếm
                </Button>
                <Button color="secondary" outline onClick={onReset}>
                    Đặt lại
                </Button>
            </Col>
        </Row>
    );
}

export default BorrowSearchFilter;
