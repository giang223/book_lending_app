import React, { useState } from "react";
import BorrowDetailModal from "./BorrowDetailModal";
import BorrowRecordRow from "./BorrowRecordRow";

function BorrowRecordTable(props) {
    const { records, onCancelRecord } = props;

    const [selectedRecord, setSelectedRecord] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenDetail = (record) => {
        setSelectedRecord(record);
        setIsModalOpen(true);
    };

    const handleCloseDetail = () => {
        setSelectedRecord(null);
        setIsModalOpen(false);
    };

    if (!records || records.length === 0) {
        return (
            <div
                className="alert alert-info text-center"
                style={{ marginTop: "20px" }}
            >
                Bạn chưa có lịch sử mượn sách nào.
            </div>
        );
    }

    return (
        <div className="borrow-record-table-container">
            <div className="table-responsive">
                <table className="table table-hover table-striped table-bordered">
                    <thead className="thead-dark">
                        <tr>
                            <th>Mã phiếu</th>
                            <th>Ngày mượn</th>
                            <th>Số lượng</th>
                            <th>Trạng thái phiếu</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {records.map((record) => (
                            <BorrowRecordRow
                                key={record.id}
                                record={record}
                                onSelectRecord={handleOpenDetail}
                                onCancelRecord={onCancelRecord}
                            />
                        ))}
                    </tbody>
                </table>
            </div>

            <BorrowDetailModal
                record={selectedRecord}
                isOpen={isModalOpen}
                onClose={handleCloseDetail}
            />
        </div>
    );
}

export default BorrowRecordTable;
