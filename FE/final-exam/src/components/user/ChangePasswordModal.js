import React, { useEffect, useState } from "react";
import {
    Alert,
    Button,
    Form,
    FormFeedback,
    FormGroup,
    Input,
    Label,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
} from "reactstrap";

function ChangePasswordModal(props) {
    const { isOpen, onClose, onSave, serverError } = props;

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
            setErrors({});
        }
    }, [isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.currentPassword) {
            newErrors.currentPassword = "Mật khẩu hiện tại không được để trống";
        }

        if (!formData.newPassword) {
            newErrors.newPassword = "Mật khẩu mới không được để trống";
        } else if (formData.newPassword.length < 6) {
            newErrors.newPassword = "Mật khẩu mới phải có ít nhất 6 ký tự";
        } else if (formData.newPassword === formData.currentPassword) {
            newErrors.newPassword =
                "Mật khẩu mới không được trùng với mật khẩu hiện tại";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Xác nhận mật khẩu không được để trống";
        } else if (formData.confirmPassword !== formData.newPassword) {
            newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        onSave({
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
        });
    };
    return (
        <Modal isOpen={isOpen} toggle={onClose} centered size="md">
            <ModalHeader toggle={onClose}>Thay đổi mật khẩu</ModalHeader>
            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    {serverError && <Alert color="danger">{serverError}</Alert>}

                    <FormGroup>
                        <Label for="currentPassword">
                            Mật khẩu hiện tại{" "}
                            <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="password"
                            name="currentPassword"
                            id="currentPassword"
                            placeholder="Nhập mật khẩu hiện tại"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            invalid={!!errors.currentPassword}
                        />
                        {errors.currentPassword && (
                            <FormFeedback>
                                {errors.currentPassword}
                            </FormFeedback>
                        )}
                    </FormGroup>

                    <FormGroup>
                        <Label for="newPassword">
                            Mật khẩu mới <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="password"
                            name="newPassword"
                            id="newPassword"
                            placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                            value={formData.newPassword}
                            onChange={handleChange}
                            invalid={!!errors.newPassword}
                        />
                        {errors.newPassword && (
                            <FormFeedback>{errors.newPassword}</FormFeedback>
                        )}
                    </FormGroup>

                    <FormGroup>
                        <Label for="confirmPassword">
                            Xác nhận mật khẩu mới{" "}
                            <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="password"
                            name="confirmPassword"
                            id="confirmPassword"
                            placeholder="Nhập lại mật khẩu mới"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            invalid={!!errors.confirmPassword}
                        />
                        {errors.confirmPassword && (
                            <FormFeedback>
                                {errors.confirmPassword}
                            </FormFeedback>
                        )}
                    </FormGroup>
                </ModalBody>

                <ModalFooter>
                    <Button color="secondary" outline onClick={onClose}>
                        Hủy
                    </Button>
                    <Button color="primary" type="submit">
                        Cập nhật mật khẩu
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}

export default ChangePasswordModal;
