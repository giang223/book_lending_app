import React, { useEffect, useState } from "react";
import {
    Alert,
    Button,
    Col,
    Form,
    FormFeedback,
    FormGroup,
    Input,
    Label,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Row,
} from "reactstrap";

function BorrowFormModal(props) {
    const { isOpen, toggle, onSubmit } = props;

    const [username, setUsername] = useState("");
    const [bookIds, setBookIds] = useState([""]);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        if (isOpen) {
            setUsername("");
            setBookIds([""]);
            setErrors({});
            setServerError("");
        }
    }, [isOpen]);

    const handleAddBookField = () => {
        setBookIds([...bookIds, ""]);
    };

    const handleRemoveBookField = (index) => {
        if (bookIds.length <= 1) return;
        const updated = bookIds.filter((_, i) => i !== index);
        setBookIds(updated);
    };

    const handleBookIdChange = (index, value) => {
        const updated = [...bookIds];
        updated[index] = value;
        setBookIds(updated);
    };

    const validate = () => {
        const newErrors = {};

        if (!username.trim()) {
            newErrors.username = "Username không được để trống";
        } else if (username.length > 100) {
            newErrors.username = "Username không được dài quá 100 ký tự";
        }

        const validBookIds = bookIds
            .map((id) => Number(id))
            .filter((id) => !isNaN(id) && id > 0);

        if (validBookIds.length === 0) {
            newErrors.bookIds = "Phải chọn ít nhất 1 cuốn sách để mượn";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        if (!validate()) return;

        const payload = {
            username: username.trim(),
            bookIds: bookIds
                .map((id) => Number(id))
                .filter((id) => !isNaN(id) && id > 0),
        };

        try {
            await onSubmit(payload);
        } catch (error) {
            setServerError(
                typeof error === "string"
                    ? error
                    : error?.response?.data?.message ||
                          error?.message ||
                          "Có lỗi xảy ra, vui lòng thử lại!",
            );
        }
    };

    return (
        <Modal isOpen={isOpen} toggle={toggle} centered>
            <Form onSubmit={handleSubmit}>
                <ModalHeader toggle={toggle}>Tạo Phiếu Mượn Mới</ModalHeader>

                <ModalBody>
                    {serverError && (
                        <Alert color="danger" className="mb-3">
                            <strong>Lỗi hệ thống:</strong> {serverError}
                        </Alert>
                    )}

                    <FormGroup>
                        <Label for="username" className="fw-semibold">
                            Username độc giả{" "}
                            <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="text"
                            id="username"
                            placeholder="Nhập tên tài khoản độc giả..."
                            value={username}
                            maxLength={100}
                            invalid={!!errors.username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        {errors.username && (
                            <FormFeedback>{errors.username}</FormFeedback>
                        )}
                    </FormGroup>

                    <FormGroup className="mt-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <Label className="fw-semibold mb-0">
                                Danh sách ID Sách{" "}
                                <span className="text-danger">*</span>
                            </Label>
                            <Button
                                type="button"
                                color="success"
                                size="sm"
                                outline
                                onClick={handleAddBookField}
                            >
                                + Thêm sách
                            </Button>
                        </div>

                        {bookIds.map((id, index) => (
                            <Row
                                key={index}
                                className="mb-2 align-items-center"
                            >
                                <Col>
                                    <Input
                                        type="number"
                                        min="1"
                                        placeholder={`Nhập ID sách #${index + 1}`}
                                        value={id}
                                        invalid={
                                            !!errors.bookIds && index === 0
                                        }
                                        onChange={(e) =>
                                            handleBookIdChange(
                                                index,
                                                e.target.value,
                                            )
                                        }
                                    />
                                </Col>
                                {bookIds.length > 1 && (
                                    <Col xs="auto" className="ps-0">
                                        <Button
                                            type="button"
                                            color="danger"
                                            outline
                                            size="sm"
                                            onClick={() =>
                                                handleRemoveBookField(index)
                                            }
                                        >
                                            Xóa
                                        </Button>
                                    </Col>
                                )}
                            </Row>
                        ))}

                        {errors.bookIds && (
                            <div className="text-danger small mt-1">
                                {errors.bookIds}
                            </div>
                        )}
                    </FormGroup>
                </ModalBody>

                <ModalFooter>
                    <Button
                        type="button"
                        color="secondary"
                        outline
                        onClick={toggle}
                    >
                        Hủy
                    </Button>
                    <Button color="primary" type="submit">
                        Tạo phiếu mượn
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}

export default BorrowFormModal;
