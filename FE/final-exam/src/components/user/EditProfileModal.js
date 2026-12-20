import React, { useEffect, useState } from "react";
import {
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

function EditProfileModal(props) {
    const { isOpen, onClose, user, onSave } = props;
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState("");
    const [errors, setErrors] = useState({});

    const getAvatarSrc = (avatarUrl) => {
        if (!avatarUrl) return "/img_user/default-user.jpg";
        return `/img_user/${avatarUrl}`;
    };

    useEffect(() => {
        if (isOpen && user) {
            setFullName(user.fullName || "");
            setEmail(user.email || "");
            setAvatarFile(null);
            setAvatarPreview(getAvatarSrc(user.avatarUrl));
            setErrors({});
        }
    }, [isOpen, user]);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[a-zA-Z0-9_+.-]+@[a-zA-Z0-9.-]+$/;

        if (!fullName.trim()) {
            newErrors.fullName = "Họ và tên không được để trống";
        } else if (fullName.trim().length > 100) {
            newErrors.fullName = "Họ và tên tối đa 100 ký tự";
        }

        if (!email.trim()) {
            newErrors.email = "Email không được để trống";
        } else if (!emailRegex.test(email.trim())) {
            newErrors.email = "Email không đúng định dạng";
        } else if (email.trim().length > 100) {
            newErrors.email = "Email tối đa 100 ký tự";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const formData = new FormData();
        formData.append("fullName", fullName.trim());
        formData.append("email", email.trim());
        if (avatarFile) {
            formData.append("avatar", avatarFile);
        }

        onSave(formData);
    };
    return (
        <Modal isOpen={isOpen} toggle={onClose} centered size="md">
            <ModalHeader toggle={onClose}>
                Chỉnh sửa thông tin cá nhân
            </ModalHeader>
            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    <FormGroup className="text-center mb-4">
                        <div className="mb-2">
                            <img
                                src={avatarPreview}
                                alt="Avatar Preview"
                                className="rounded-circle border"
                                style={{
                                    width: "100px",
                                    height: "100px",
                                    objectFit: "cover",
                                }}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "/img_user/default-user.jpg";
                                }}
                            />
                        </div>
                        <Label
                            for="avatarInput"
                            className="btn btn-sm btn-outline-primary mb-0 cursor-pointer"
                        >
                            Đổi ảnh đại diện
                        </Label>
                        <Input
                            type="file"
                            name="avatar"
                            id="avatarInput"
                            accept="image/*"
                            onChange={handleFileChange}
                            style={{ display: "none" }}
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="fullName">
                            Họ và tên <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="text"
                            name="fullName"
                            id="fullName"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            invalid={!!errors.fullName}
                            maxLength={100}
                        />
                        {errors.fullName && (
                            <FormFeedback>{errors.fullName}</FormFeedback>
                        )}
                    </FormGroup>

                    <FormGroup>
                        <Label for="email">
                            Địa chỉ Email <span className="text-danger">*</span>
                        </Label>
                        <Input
                            type="email"
                            name="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            invalid={!!errors.email}
                            maxLength={100}
                        />
                        {errors.email && (
                            <FormFeedback>{errors.email}</FormFeedback>
                        )}
                    </FormGroup>
                </ModalBody>

                <ModalFooter>
                    <Button color="secondary" outline onClick={onClose}>
                        Hủy
                    </Button>
                    <Button color="primary" type="submit">
                        Lưu thay đổi
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}

export default EditProfileModal;
