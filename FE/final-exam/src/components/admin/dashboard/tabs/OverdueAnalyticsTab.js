import React, { useEffect, useState } from "react";
import { Table, Badge, Spinner } from "reactstrap";
import { getBorrowRecordsPageAPI } from "../../../../API/BorrowAPI";
import { getStatusMeta, isRecordOverdue } from "../../../../utils/StatusHelper";

export default function OverdueAnalyticsTab() {
    const [overdueRecords, setOverdueRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOverdueRecords = async () => {
            try {
                setLoading(true);
                const res = await getBorrowRecordsPageAPI({
                    page: 0,
                    size: 100,
                    status: "BORROWED",
                });
                const allRecords = res?.content || res || [];

                const filtered = allRecords.filter((record) =>
                    isRecordOverdue(record),
                );
                setOverdueRecords(filtered);
            } catch (error) {
                console.error("Lỗi khi lấy danh sách quá hạn:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOverdueRecords();
    }, []);

    const getDaysLate = (dueDate) => {
        if (!dueDate) return 0;
        const due = new Date(dueDate);
        const today = new Date();
        const diffTime = today - due;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 0;
    };

    const overdueMeta = getStatusMeta("OVERDUE");

    return (
        <div className="py-2">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0 text-danger d-flex align-items-center gap-2">
                    <span>⚠️</span> Danh Sách Phân Tích Quá Hạn
                </h6>
                <Badge
                    color={overdueMeta.badgeClass}
                    pill
                    className="px-3 py-2 fs-6"
                >
                    Tổng: {overdueRecords.length} phiếu quá hạn
                </Badge>
            </div>

            {loading ? (
                <div className="text-center py-4">
                    <Spinner size="sm" color="danger" />
                    <span className="ms-2 text-muted">
                        Đang kiểm tra danh sách quá hạn...
                    </span>
                </div>
            ) : (
                <Table
                    responsive
                    bordered
                    hover
                    align="middle"
                    className="text-center"
                >
                    <thead className="table-light">
                        <tr>
                            <th>Mã Phiếu</th>
                            <th>Độc giả</th>
                            <th>Sách quá hạn</th>
                            <th>Hạn trả</th>
                            <th>Trễ hạn</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {overdueRecords.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="6"
                                    className="text-success py-4 fw-medium"
                                >
                                    🎉 Hiện tại không có phiếu mượn nào bị quá
                                    hạn!
                                </td>
                            </tr>
                        ) : (
                            overdueRecords.map((record) => {
                                const todayStr = new Date()
                                    .toISOString()
                                    .split("T")[0];

                                const overdueDetails =
                                    record.details?.filter(
                                        (detail) =>
                                            detail.status === "BORROWED" &&
                                            detail.dueDate &&
                                            detail.dueDate < todayStr,
                                    ) || [];

                                return overdueDetails.map((detail, index) => (
                                    <tr
                                        key={`${record.id}-${detail.id || index}`}
                                        className="table-danger"
                                    >
                                        <td className="fw-bold">
                                            #{record.id}
                                        </td>
                                        <td>
                                            <div className="fw-semibold">
                                                {record.userFullName || "N/A"}
                                            </div>
                                            <small className="text-muted">
                                                @{record.userUsername || "N/A"}
                                            </small>
                                        </td>
                                        <td className="fw-medium text-start">
                                            {detail.bookTitle ||
                                                detail.book?.title ||
                                                "Sách không xác định"}
                                        </td>
                                        <td className="fw-semibold text-danger">
                                            {detail.dueDate || "--"}
                                        </td>
                                        <td>
                                            <Badge color="danger" pill>
                                                Trễ{" "}
                                                {getDaysLate(detail.dueDate)}{" "}
                                                ngày
                                            </Badge>
                                        </td>
                                        <td>
                                            <Badge
                                                color={overdueMeta.badgeClass}
                                                pill
                                            >
                                                {overdueMeta.label}
                                            </Badge>
                                        </td>
                                    </tr>
                                ));
                            })
                        )}
                    </tbody>
                </Table>
            )}
        </div>
    );
}
