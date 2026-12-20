import React from "react";
import { Table, Button, Badge } from "reactstrap";
import { getStatusMeta, isRecordOverdue } from "../../../utils/StatusHelper";

export default function BorrowTable({
    borrowRecords = [],
    onViewDetail,
    onApprove,
    onReject,
    onConfirmPickup,
    onDelete,
}) {
    return (
        <Table responsive bordered hover align="middle" className="text-center">
            <thead className="table-light">
                <tr>
                    <th>ID Phiếu</th>
                    <th>Độc giả</th>
                    <th>Ngày mượn</th>
                    <th>Số lượng sách</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                {borrowRecords.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="text-muted py-4">
                            Không tìm thấy dữ liệu phiếu mượn
                        </td>
                    </tr>
                ) : (
                    borrowRecords.map((record) => {
                        const overdue = isRecordOverdue(record);
                        const statusMeta = overdue
                            ? getStatusMeta("OVERDUE")
                            : getStatusMeta(record.status);

                        return (
                            <tr
                                key={record.id}
                                className={overdue ? "table-danger" : ""}
                            >
                                <td className="fw-bold">#{record.id}</td>
                                <td>
                                    <div className="fw-semibold">
                                        {record.userFullName}
                                    </div>
                                    <small className="text-muted">
                                        @{record.userUsername}
                                    </small>
                                </td>
                                <td>{record.borrowDate || "--"}</td>
                                <td>
                                    <Badge color="secondary" pill>
                                        {record.details?.length || 0} cuốn
                                    </Badge>
                                </td>
                                <td>
                                    <Badge color={statusMeta.badgeClass} pill>
                                        {statusMeta.label}
                                    </Badge>
                                </td>
                                <td>
                                    <div className="d-flex justify-content-center gap-1">
                                        <Button
                                            color="info"
                                            size="sm"
                                            outline
                                            onClick={() => onViewDetail(record)}
                                        >
                                            Chi tiết
                                        </Button>

                                        {record.status === "PENDING" && (
                                            <>
                                                <Button
                                                    color="success"
                                                    size="sm"
                                                    onClick={() =>
                                                        onApprove(record.id)
                                                    }
                                                >
                                                    Duyệt
                                                </Button>
                                                <Button
                                                    color="danger"
                                                    size="sm"
                                                    onClick={() =>
                                                        onReject(record.id)
                                                    }
                                                >
                                                    Từ chối
                                                </Button>
                                            </>
                                        )}

                                        {record.status === "APPROVED" && (
                                            <Button
                                                color="primary"
                                                size="sm"
                                                onClick={() =>
                                                    onConfirmPickup(record.id)
                                                }
                                            >
                                                Lấy sách
                                            </Button>
                                        )}

                                        <Button
                                            color="danger"
                                            size="sm"
                                            outline
                                            onClick={() => onDelete(record.id)}
                                        >
                                            Xóa
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })
                )}
            </tbody>
        </Table>
    );
}
