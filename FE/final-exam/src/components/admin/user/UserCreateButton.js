import React from "react";
import { Button } from "reactstrap";

export default function UserCreateButton({ onClick }) {
    return (
        <Button color="primary" onClick={onClick}>
            + Tạo mới người dùng
        </Button>
    );
}
