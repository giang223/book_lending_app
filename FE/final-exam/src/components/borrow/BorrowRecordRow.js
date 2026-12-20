import React from "react";
import { Badge, Button } from "reactstrap";
import { getStatusMeta } from "../../utils/StatusHelper";

function BorrowRecordRow(props) {
    const { record, onSelectRecord, onCancelRecord } = props;
    const statusMeta = getStatusMeta(record.status);

    return (
        <tr>
            <td>
                <strong>#{record.id}</strong>
            </td>
            <td>{record.borrowDate}</td>
            <td>
                <Badge color="secondary">{record.details?.length || 0}</Badge>{" "}
                cuốn
            </td>
            <td>
                <Badge color={statusMeta.badgeClass}>{statusMeta.label}</Badge>
            </td>
            <td>
                <div className="d-flex align-items-center justify-content-center gap-2">
                    <Button
                        color="info"
                        size="sm"
                        onClick={() => onSelectRecord(record)}
                    >
                        Xem chi tiết
                    </Button>

                    {record.status === "PENDING" && (
                        <Button
                            color="danger"
                            size="sm"
                            onClick={() => onCancelRecord(record.id)}
                        >
                            Hủy
                        </Button>
                    )}
                </div>
            </td>
        </tr>
    );
}

export default BorrowRecordRow;
