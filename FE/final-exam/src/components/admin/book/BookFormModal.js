import React, { useEffect, useState } from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col,
    FormFeedback,
    Alert,
} from "reactstrap";

const defaultFormData = {
    title: "",
    author: "",
    isbn: "",
    totalCopies: 1,
    description: "",
    publishDate: "",
    language: "Tiếng Việt",
    numberOfPages: "",
    image: null,
    categories: [],
};

const ISBN_REGEX = /^(?=(?:\D*\d){13}$)(978|979)-\d{1,5}-\d{1,7}-\d{1,7}-\d$/;

export default function BookFormModal(props) {
    const { isOpen, toggle, onSubmit, initialData } = props;
    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || "",
                author: initialData.author || "",
                isbn: initialData.isbn || "",
                totalCopies: initialData.totalCopies || 1,
                description: initialData.description || "",
                publishDate: initialData.publishDate || "",
                language: initialData.language || "Tiếng Việt",
                numberOfPages: initialData.numberOfPages || "",
                image: null,
                categories: initialData.categories || [],
            });
        } else {
            setFormData(defaultFormData);
        }
        setErrors({});
        setServerError("");
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image") {
            setFormData((prev) => ({ ...prev, image: files[0] }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim())
            newErrors.title = "Tên sách không được để trống";
        if (!formData.author.trim())
            newErrors.author = "Tên tác giả không được để trống";
        if (!formData.isbn.trim()) {
            newErrors.isbn = "ISBN không được để trống";
        } else if (!ISBN_REGEX.test(formData.isbn)) {
            newErrors.isbn =
                "ISBN-13 phải đúng định dạng (VD: 978-0-13-468599-1)";
        }
        if (!formData.totalCopies || formData.totalCopies < 1) {
            newErrors.totalCopies = "Tổng số lượng phải lớn hơn 0";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        if (!validateForm()) return;

        const submitData = new FormData();
        Object.keys(formData).forEach((key) => {
            if (key === "image") {
                if (formData.image) submitData.append("image", formData.image);
            } else if (key === "categories") {
                if (formData.categories?.length) {
                    submitData.append(
                        "categories",
                        JSON.stringify(formData.categories),
                    );
                }
            } else if (formData[key] !== null && formData[key] !== "") {
                submitData.append(key, formData[key]);
            }
        });

        try {
            await onSubmit(submitData);
        } catch (error) {
            setServerError(
                typeof error === "string"
                    ? error
                    : error?.message || "Lỗi xử lý yêu cầu",
            );
        }
    };

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" centered fade={false}>
            <Form onSubmit={handleSubmit}>
                <ModalHeader toggle={toggle}>
                    {initialData
                        ? `Cập Nhật Sách #${initialData.id}`
                        : "Thêm Sách Mới"}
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
                                    Tên sách{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    invalid={!!errors.title}
                                    placeholder="Nhập tên sách"
                                />
                                <FormFeedback>{errors.title}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Tác giả{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    name="author"
                                    value={formData.author}
                                    onChange={handleChange}
                                    invalid={!!errors.author}
                                    placeholder="Nhập tên tác giả"
                                />
                                <FormFeedback>{errors.author}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Mã ISBN{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    name="isbn"
                                    value={formData.isbn}
                                    onChange={handleChange}
                                    invalid={!!errors.isbn}
                                    placeholder="VD: 978-0-13-468599-1"
                                />
                                <FormFeedback>{errors.isbn}</FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Tổng số lượng{" "}
                                    <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    type="number"
                                    name="totalCopies"
                                    min="1"
                                    value={formData.totalCopies}
                                    onChange={handleChange}
                                    invalid={!!errors.totalCopies}
                                />
                                <FormFeedback>
                                    {errors.totalCopies}
                                </FormFeedback>
                            </FormGroup>
                        </Col>

                        <Col md={4}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Ngày xuất bản
                                </Label>
                                <Input
                                    type="date"
                                    name="publishDate"
                                    value={formData.publishDate}
                                    onChange={handleChange}
                                />
                            </FormGroup>
                        </Col>

                        <Col md={4}>
                            <FormGroup>
                                <Label className="fw-semibold">Ngôn ngữ</Label>
                                <Input
                                    name="language"
                                    value={formData.language}
                                    onChange={handleChange}
                                />
                            </FormGroup>
                        </Col>

                        <Col md={4}>
                            <FormGroup>
                                <Label className="fw-semibold">Số trang</Label>
                                <Input
                                    type="number"
                                    name="numberOfPages"
                                    value={formData.numberOfPages}
                                    onChange={handleChange}
                                />
                            </FormGroup>
                        </Col>

                        <Col md={12}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Hình ảnh bìa sách
                                </Label>
                                <Input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={handleChange}
                                />
                            </FormGroup>
                        </Col>

                        <Col md={12}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Mô tả nội dung
                                </Label>
                                <Input
                                    type="textarea"
                                    name="description"
                                    rows="3"
                                    value={formData.description}
                                    onChange={handleChange}
                                />
                            </FormGroup>
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter>
                    <Button color="secondary" outline onClick={toggle}>
                        Hủy
                    </Button>
                    <Button color="primary" type="submit">
                        {initialData ? "Lưu thay đổi" : "Tạo sách mới"}
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}
