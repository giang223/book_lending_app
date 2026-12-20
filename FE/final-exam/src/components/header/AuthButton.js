import "./Header.css";
import { Button } from "reactstrap";

export default function AuthButton(props) {
    return (
        <div className="header-auth">
            <Button
                color="link"
                className="login-link text-decoration-none p-0 me-3"
                onClick={props.onLogin}
            >
                Đăng nhập
            </Button>
            <Button
                color="warning"
                className="btn-register"
                onClick={props.onRegister}
            >
                Đăng ký
            </Button>
        </div>
    );
}
