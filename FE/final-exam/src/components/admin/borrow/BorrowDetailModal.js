import React, { useEffect, useState } from "react";
import {
    Badge,
    Button,
    Col,
    Form,
    Input,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Row,
    Table,
} from "reactstrap";
import { getStatusMeta } from "../../../utils/StatusHelper";

function BorrowDetailModal(props) {
    const { isOpen, toggle, record, onUpdate } = props;
    const [details, setDetails] = useState([]);
    const canEdit =
        record?.status === "BORROWED" || record?.status === "RETURNED";

    useEffect(() => {
        if (record && record.details) {
            setDetails(
                record.details.map((item) => ({
                    bookId: item.bookId,
                    bookTitle: item.bookTitle,
                    dueDate: item.dueDate,
                    status: item.status,
                })),
            );
        }
    }, [record, isOpen]);

    if (!record) return null;
    const recordStatusMeta = getStatusMeta(record.status);

    const handleDetailChange = (index, field, value) => {
        const updatedDetails = [...details];
        updatedDetails[index][field] = value;
        setDetails(updatedDetails);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!canEdit) return;

        const payload = {
            details: details.map((item) => ({
                bookId: item.bookId,
                status: item.status,
                dueDate: item.dueDate || null,
            })),
        };

        onUpdate(record.id, payload);
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            fade={false}
            modalClassName="custom-borrow-modal"
        >
            <style>{`
                .custom-borrow-modal .modal-dialog {
                    max-width: 900px !important;
                    width: 90% !important;
                }
            `}</style>

            <Form onSubmit={handleSubmit}>
                <ModalHeader toggle={toggle}>
                    Chi Tiết Phiếu Mượn #{record.id}
                    {!canEdit && (
                        <small className="ms-2 text-muted fs-6">
                            (Chế độ chỉ xem)
                        </small>
                    )}
                </ModalHeader>

                <ModalBody>
                    <Row className="mb-3 bg-light p-3 rounded mx-0">
                        <Col md={6}>
                            <div>
                                <strong>Độc giả:</strong> {record.userFullName}{" "}
                                (@{record.userUsername})
                            </div>
                            <div>
                                <strong>Ngày mượn:</strong>{" "}
                                {record.borrowDate || "N/A"}
                            </div>
                        </Col>
                        <Col md={6}>
                            <div>
                                <strong>Trạng thái phiếu: </strong>
                                <Badge
                                    color={recordStatusMeta.badgeClass}
                                    pill
                                    className="ms-1"
                                >
                                    {recordStatusMeta.label}
                                </Badge>
                            </div>
                        </Col>
                    </Row>

                    <h6 className="fw-bold mb-3">Danh sách sách mượn:</h6>

                    <Table
                        responsive
                        bordered
                        hover
                        align="middle"
                        className="text-center"
                    >
                        <thead className="table-light">
                            <tr>
                                <th style={{ width: "80px" }}>ID Sách</th>
                                <th className="text-start">Tên Sách</th>
                                <th style={{ width: "160px" }}>Hạn Trả</th>
                                <th style={{ width: "170px" }}>Trạng Thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {details.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-muted py-3">
                                        Không có dữ liệu sách
                                    </td>
                                </tr>
                            ) : (
                                details.map((item, index) => {
                                    const statusMeta = getStatusMeta(
                                        item.status,
                                    );

                                    return (
                                        <tr key={item.bookId || index}>
                                            <td className="fw-bold">
                                                #{item.bookId}
                                            </td>

                                            <td className="text-start fw-semibold">
                                                {item.bookTitle}
                                            </td>

                                            <td>
                                                {canEdit ? (
                                                    <Input
                                                        type="date"
                                                        bsSize="sm"
                                                        value={item.dueDate}
                                                        onChange={(e) =>
                                                            handleDetailChange(
                                                                index,
                                                                "dueDate",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                ) : (
                                                    item.dueDate || "--"
                                                )}
                                            </td>

                                            <td>
                                                {canEdit ? (
                                                    <Input
                                                        type="select"
                                                        bsSize="sm"
                                                        value={item.status}
                                                        onChange={(e) =>
                                                            handleDetailChange(
                                                                index,
                                                                "status",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="BORROWED">
                                                            Đang mượn
                                                        </option>
                                                        <option value="RETURNED">
                                                            Đã trả
                                                        </option>
                                                        <option value="LOST">
                                                            Làm mất
                                                        </option>
                                                        <option value="CANCELLED">
                                                            Đã hủy
                                                        </option>
                                                    </Input>
                                                ) : (
                                                    <Badge
                                                        color={
                                                            statusMeta.badgeClass
                                                        }
                                                        pill
                                                    >
                                                        {statusMeta.label}
                                                    </Badge>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </Table>
                </ModalBody>

                <ModalFooter>
                    <Button
                        type="button"
                        color="secondary"
                        outline
                        onClick={toggle}
                    >
                        Đóng
                    </Button>
                    {canEdit && (
                        <Button color="primary" type="submit">
                            Lưu thay đổi
                        </Button>
                    )}
                </ModalFooter>
            </Form>
        </Modal>
    );
}

export default BorrowDetailModal;
