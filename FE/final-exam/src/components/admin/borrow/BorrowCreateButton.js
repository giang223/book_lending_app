import React from "react";
import { Button } from "reactstrap";

export default function BorrowCreateButton({ onClick }) {
    return (
        <Button color="primary" onClick={onClick}>
            + Tạo phiếu mượn mới
        </Button>
    );
}
