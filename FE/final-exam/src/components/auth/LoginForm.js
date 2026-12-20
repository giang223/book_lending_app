import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, FormGroup, Input, Button, Alert, Spinner } from "reactstrap";
import { useDispatch } from "react-redux";
import "./LoginForm.css";
import { loginAPI } from "../../API/AuthApi";
import { syncCartWithBorrowedBooks } from "../../utils/CartHelper";
import { loginSuccess } from "../../redux/actions/AuthAction";
import { toast } from "react-toastify";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setLoading(true);

        try {
            const res = await loginAPI({ username, password });
            const { token, role } = res;

            if (token) {
                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(res));

                dispatch(loginSuccess({ user: res, token }));

                dispatch(syncCartWithBorrowedBooks());

                toast.success("Đăng nhập thành công");
                if (role === "ADMIN") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }
            } else {
                toast.error("Đăng nhập thất bại!");
            }
        } catch (error) {
            toast.error(
                "Tài khoản không tồn tại hoặc mật khẩu không chính xác!",
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="login-card">
            <h2 className="login-card-title text-center">Đăng nhập</h2>

            {errorMessage && (
                <Alert color="danger" className="py-2 small">
                    {errorMessage}
                </Alert>
            )}

            <Form onSubmit={handleSubmit}>
                <FormGroup className="mb-3">
                    <Input
                        type="text"
                        className="custom-input"
                        placeholder="Tên đăng nhập hoặc Email"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                        required
                    />
                </FormGroup>

                <FormGroup className="mb-3">
                    <Input
                        type="password"
                        className="custom-input"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        required
                    />
                </FormGroup>

                <Button
                    type="submit"
                    className="w-100 btn-login-submit mt-2"
                    disabled={loading}
                >
                    {loading ? <Spinner size="sm" /> : "Đăng nhập"}
                </Button>

                <div className="text-center mt-3">
                    <Link to="/forgot-password" className="forgot-link">
                        Quên mật khẩu?
                    </Link>
                </div>

                <div className="login-divider"></div>

                <div className="text-center">
                    <Link to="/register" className="btn-register-new">
                        Tạo tài khoản mới
                    </Link>
                </div>
            </Form>
        </div>
    );
}
