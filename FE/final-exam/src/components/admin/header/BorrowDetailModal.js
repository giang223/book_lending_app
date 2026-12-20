import { Badge, Modal, ModalBody, ModalHeader, Table } from "reactstrap";
import { getStatusMeta } from "../../../utils/StatusHelper";

function BorrowDetailModal(props) {
    const { isOpen, toggle, borrow } = props;

    const borrowStatusMeta = getStatusMeta(borrow?.status);

    const books = Array.isArray(borrow?.details) ? borrow.details : [];

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" centered fade={false}>
            <ModalHeader toggle={toggle}>
                Chi tiết phiếu mượn #{borrow?.id || ""}
            </ModalHeader>
            <ModalBody>
                {borrow && (
                    <>
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <p className="mb-1">
                                    <strong>Người mượn:</strong>{" "}
                                    {borrow.userFullName || borrow.userUsername}
                                </p>
                                <p className="mb-1">
                                    <strong>Mã độc giả (User ID):</strong>{" "}
                                    {borrow.userId}
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p className="mb-1">
                                    <strong>Ngày mượn:</strong>{" "}
                                    {borrow.borrowDate}
                                </p>
                                <p className="mb-1">
                                    <strong>Trạng thái phiếu:</strong>{" "}
                                    <Badge color={borrowStatusMeta.badgeClass}>
                                        {borrowStatusMeta.label}
                                    </Badge>
                                </p>
                            </div>
                        </div>

                        <h6 className="fw-bold mb-2">
                            Danh sách sách đăng ký mượn:
                        </h6>
                        <Table responsive bordered hover align="middle">
                            <thead className="table-light">
                                <tr>
                                    <th>#</th>
                                    <th>Tên sách</th>
                                    <th>Tác giả</th>
                                    <th>Hạn trả</th>
                                    <th>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {books.map((item, index) => {
                                    const itemStatusMeta = getStatusMeta(
                                        item.status,
                                    );

                                    return (
                                        <tr key={item?.bookId || index}>
                                            <td>{index + 1}</td>
                                            <td className="fw-semibold">
                                                {item?.bookTitle || "N/A"}
                                            </td>
                                            <td>{item?.bookAuthor || "N/A"}</td>
                                            <td>{item?.dueDate || "N/A"}</td>
                                            <td>
                                                <Badge
                                                    color={
                                                        itemStatusMeta.badgeClass
                                                    }
                                                    pill
                                                >
                                                    {itemStatusMeta.label}
                                                </Badge>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>
                    </>
                )}
            </ModalBody>
        </Modal>
    );
}

export default BorrowDetailModal;
