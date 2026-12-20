import React from "react";
import {
    Badge,
    ModalHeader,
    ModalBody,
    Table,
    ModalFooter,
    Button,
    Modal,
} from "reactstrap";
import { getStatusMeta } from "../../utils/StatusHelper";
import "./BorrowHistory.css";

function BorrowDetailModal(props) {
    const { record, isOpen, onClose } = props;
    if (!isOpen || !record) return null;

    const recordStatusMeta = getStatusMeta(record.status);

    return (
        <Modal isOpen={isOpen} toggle={onClose} size="lg" centered>
            <ModalHeader toggle={onClose}>
                Chi tiết phiếu mượn #{record.id}
                <Badge
                    color={recordStatusMeta.badgeClass}
                    className="modal-status-badge"
                >
                    {recordStatusMeta.label}
                </Badge>
            </ModalHeader>

            <ModalBody>
                <div className="row modal-info-row">
                    <div className="col-6">
                        <strong>Ngày mượn:</strong> {record.borrowDate}
                    </div>
                    <div className="col-6 text-right">
                        <strong>Tổng số sách:</strong>{" "}
                        {record.details?.length || 0} cuốn
                    </div>
                </div>

                <Table bordered striped responsive>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Tên sách / Tác giả</th>
                            <th>Hạn trả</th>
                            <th>Ngày trả</th>
                            <th>Trạng thái sách</th>
                        </tr>
                    </thead>
                    <tbody>
                        {record.details && record.details.length > 0 ? (
                            record.details.map((detail, index) => {
                                const detailStatusMeta = getStatusMeta(
                                    detail.status,
                                );
                                return (
                                    <tr key={detail.bookId || index}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <strong>{detail.bookTitle}</strong>
                                            <br />
                                            <small className="text-muted">
                                                Tác giả:{" "}
                                                {detail.bookAuthor || "N/A"}
                                            </small>
                                        </td>
                                        <td>{detail.dueDate || "-"}</td>
                                        <td>{detail.returnDate || "-"}</td>
                                        <td>
                                            <Badge
                                                color={
                                                    detailStatusMeta.badgeClass
                                                }
                                            >
                                                {detailStatusMeta.label}
                                            </Badge>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan="6"
                                    className="text-center text-muted"
                                >
                                    Không có thông tin chi tiết sách.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </ModalBody>

            <ModalFooter>
                <Button color="secondary" onClick={onClose}>
                    Đóng
                </Button>
            </ModalFooter>
        </Modal>
    );
}

export default BorrowDetailModal;
