import React from "react";
import { useSelector } from "react-redux";
import {
    Badge,
    UncontrolledDropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
    Button,
} from "reactstrap";

export default function NotificationDropdown(props) {
    const { pendingBorrows = [] } = useSelector((state) => state.borrows);
    const { onSelectBorrow } = props;
    return (
        <UncontrolledDropdown nav inNavbar>
            <DropdownToggle
                nav
                className="notification-bell p-0 border-0 bg-transparent"
            >
                🔔
                {pendingBorrows.length > 0 && (
                    <Badge color="danger" pill className="notification-badge">
                        {pendingBorrows.length > 9
                            ? "9+"
                            : pendingBorrows.length}
                    </Badge>
                )}
            </DropdownToggle>

            <DropdownMenu
                end
                style={{
                    width: "350px",
                    maxHeight: "400px",
                    overflowY: "auto",
                }}
            >
                <div className="px-3 py-2 border-bottom fw-bold text-dark d-flex justify-content-between align-items-center">
                    <span>Phiếu mượn chờ duyệt</span>
                    <Badge color="warning" className="text-dark">
                        {pendingBorrows.length}
                    </Badge>
                </div>

                {pendingBorrows.length === 0 ? (
                    <div className="p-3 text-center text-muted small">
                        Không có phiếu mượn nào chờ duyệt
                    </div>
                ) : (
                    pendingBorrows.map((item) => (
                        <DropdownItem
                            key={item.id}
                            tag="div"
                            className="p-3 border-bottom text-wrap"
                            toggle={false}
                        >
                            <div className="d-flex justify-content-between align-items-start mb-1">
                                <strong className="text-primary">
                                    {item.userUsername}
                                </strong>
                                <small className="text-muted">
                                    {item.borrowDate}
                                </small>
                            </div>
                            <div className="small text-secondary mb-2">
                                Số lượng sách:{" "}
                                <strong>
                                    {item.details?.length || 0} cuốn
                                </strong>
                            </div>
                            <Button
                                color="primary"
                                outline
                                size="sm"
                                className="w-100 py-1"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectBorrow(item);
                                }}
                            >
                                Xem chi tiết
                            </Button>
                        </DropdownItem>
                    ))
                )}
            </DropdownMenu>
        </UncontrolledDropdown>
    );
}
