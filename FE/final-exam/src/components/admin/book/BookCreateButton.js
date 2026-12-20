import React from "react";
import { Button } from "reactstrap";

export default function BookCreateButton(props) {
    const { onClick } = props;
    return (
        <Button color="primary" onClick={onClick}>
            + Tạo mới sách
        </Button>
    );
}
