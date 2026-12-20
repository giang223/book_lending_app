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
const defaultFormData = {
    username: "",
    password: "",
    fullName: "",
    email: "",
};

const EMAIL_REGEX = /^[a-zA-Z0-9_+.-]+@[a-zA-Z0-9.-]+$/;

function UserFormModal(props) {
    const { isOpen, toggle, onSubmit, initialData } = props;
    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData({
                username: initialData.username || "",
                password: "",
                fullName: initialData.fullName || "",
                email: initialData.email || "",
            });
        } else {
            setFormData(defaultFormData);
        }
        setErrors({});
        setServerError("");
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.username.trim()) {
            newErrors.username = "Username không được để trống";
        } else if (formData.username.length > 50) {
            newErrors.username = "Username tối đa 50 ký tự";
        }

        if (formData.password && formData.password.length < 6) {
            newErrors.password = "Mật khẩu phải có tối thiểu 6 ký tự";
        }

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Họ và tên không được để trống";
        } else if (formData.fullName.length > 100) {
            newErrors.fullName = "Họ và tên tối đa 100 ký tự";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email không được để trống";
        } else if (formData.email.length > 100) {
            newErrors.email = "Email tối đa 100 ký tự";
        } else if (!EMAIL_REGEX.test(formData.email)) {
            newErrors.email = "Email không đúng định dạng";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        if (!validateForm()) return;

        const payload = {
            username: formData.username.trim(),
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
        };

        if (formData.password) {
            payload.password = formData.password;
        }

        try {
            await onSubmit(payload);
        } catch (error) {
            setServerError(
                typeof error === "string"
                    ? error
                    : error?.response?.data?.message ||
                          error?.message ||
                          "Lỗi xử lý yêu cầu",
            );
        }
    };
    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" centered fade={false}>
            <Form onSubmit={handleSubmit}>
                <ModalHeader toggle={toggle}>
                    {initialData
                        ? `Cập Nhật Người Dùng #${initialData.id}`
                        : "Thêm Người Dùng Mới"}
                </ModalHeader>
                <ModalBody>
                    {serverError && (
                        <Alert color="danger" className="mb-3">
                            <strong>Lỗi hệ thống:</strong> {serverError}
                        </Alert>
                    )}

                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Username{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    invalid={!!errors.username}
                                    placeholder="Nhập username"
                                    disabled={!!initialData}
                                />
                                <FormFeedback>{errors.username}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">Mật khẩu</Label>
                                <Input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    invalid={!!errors.password}
                                    placeholder={
                                        initialData
                                            ? "Bỏ trống nếu không muốn đổi mật khẩu"
                                            : "Tối thiểu 6 ký tự hoặc mặc định"
                                    }
                                />
                                <FormFeedback>{errors.password}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Họ và tên{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    invalid={!!errors.fullName}
                                    placeholder="Nhập họ và tên"
                                />
                                <FormFeedback>{errors.fullName}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Email <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    invalid={!!errors.email}
                                    placeholder="VD: example@gmail.com"
                                />
                                <FormFeedback>{errors.email}</FormFeedback>
                            </FormGroup>
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter>
                    <Button color="secondary" outline onClick={toggle}>
                        Hủy
                    </Button>
                    <Button color="primary" type="submit">
                        {initialData ? "Lưu thay đổi" : "Tạo người dùng"}
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}

export default UserFormModal;
