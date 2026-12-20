import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, FormGroup, Input, Button } from "reactstrap";
import "./RegisterForm.css";
import {
    registerAPI,
    checkUsernameAPI,
    checkEmailAPI,
} from "../../API/AuthApi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
    const [fullName, setFullName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [usernameError, setUsernameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        if (!username.trim()) {
            setUsernameError("");
            return;
        }

        if (username.length < 6) {
            setUsernameError("Tên đăng nhập phải có ít nhất 6 ký tự.");
            return;
        }

        setUsernameError("");

        const timer = setTimeout(async () => {
            try {
                const res = await checkUsernameAPI(username);
                const exists = typeof res === "boolean" ? res : res?.exists;

                if (exists) {
                    setUsernameError("Tên đăng nhập đã tồn tại.");
                } else {
                    setUsernameError("");
                }
            } catch (err) {
                console.error(err);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [username]);

    useEffect(() => {
        if (!email.trim()) {
            setEmailError("");
            return;
        }

        if (email.length < 6) {
            setEmailError("Email phải có ít nhất 6 ký tự.");
            return;
        }

        if (!EMAIL_REGEX.test(email)) {
            setEmailError("Email không đúng định dạng.");
            return;
        }

        setEmailError("");

        const timer = setTimeout(async () => {
            try {
                const res = await checkEmailAPI(email);
                const exists = typeof res === "boolean" ? res : res?.exists;

                if (exists) {
                    setEmailError("Email đã tồn tại.");
                } else {
                    setEmailError("");
                }
            } catch (err) {
                console.error(err);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [email]);

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setPassword(val);

        if (!val || val.length >= 6) {
            setPasswordError("");
        } else {
            setPasswordError("Mật khẩu phải có ít nhất 6 ký tự.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (usernameError || emailError || passwordError) {
            alert("Vui lòng kiểm tra lại các thông tin báo lỗi!");
            return;
        }

        if (username.length < 6 || email.length < 6 || password.length < 6) {
            alert(
                "Các trường thông tin (trừ Họ và tên) phải có ít nhất 6 ký tự!",
            );
            return;
        }

        try {
            await registerAPI({ username, password, fullName, email });
            alert(
                "Đăng ký tài khoản thành công! Chuyển hướng sang trang Đăng nhập.",
            );
            navigate("/login");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                    "Đăng ký thất bại, vui lòng thử lại!",
            );
        }
    };

    return (
        <div className="register-card">
            <h2 className="register-card-title text-center">Tạo tài khoản</h2>

            <Form onSubmit={handleSubmit}>
                <FormGroup className="mb-3">
                    <Input
                        type="text"
                        className="custom-input"
                        placeholder="Họ và tên"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                </FormGroup>

                <FormGroup className="mb-3">
                    <Input
                        type="text"
                        className="custom-input"
                        placeholder="Tên đăng nhập"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    {usernameError && (
                        <small className="error-msg">{usernameError}</small>
                    )}
                </FormGroup>

                <FormGroup className="mb-3">
                    <Input
                        type="email"
                        className="custom-input"
                        placeholder="Địa chỉ Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    {emailError && (
                        <small className="error-msg">{emailError}</small>
                    )}
                </FormGroup>

                <FormGroup className="mb-3">
                    <Input
                        type="password"
                        className="custom-input"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={handlePasswordChange}
                        required
                    />
                    {passwordError && (
                        <small className="error-msg">{passwordError}</small>
                    )}
                </FormGroup>

                <Button
                    type="submit"
                    className="w-100 btn-register-submit mt-2"
                    disabled={Boolean(
                        usernameError || emailError || passwordError,
                    )}
                >
                    Đăng ký
                </Button>

                <div className="register-divider"></div>

                <div className="text-center">
                    <Link to="/login" className="login-redirect-link">
                        Đã có tài khoản? Đăng nhập tại đây
                    </Link>
                </div>
            </Form>
        </div>
    );
}
