import React, { useState } from "react";
import "./CartModal.css";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import { createBorrowRequestAPI } from "../../API/BorrowAPI";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    clearCart,
    closeCart,
    removeFromCart,
} from "../../redux/actions/CartAction";
import { fetchBorrowHistoryAPI } from "../../redux/actions/UserHistoryAction";
import { toast } from "react-toastify";

export default function CartModal(props) {
    const { isCartOpen, cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);
    const handleCreateBorrow = async () => {
        if (!cartItems || cartItems.length === 0) return;

        const bookIds = cartItems.map((item) => item.id);

        const token = localStorage.getItem("token");
        if (!token) {
            alert("Vui lòng đăng nhập để thực hiện mượn sách!");
            navigate("/login");
            return;
        }

        try {
            setSubmitting(true);
            const message = await createBorrowRequestAPI(bookIds);
            await dispatch(fetchBorrowHistoryAPI());
            toast.success(message);
            dispatch(clearCart());
            dispatch(closeCart());
        } catch (error) {
            const errorMsg =
                error.response?.data?.message ||
                "Gửi yêu cầu mượn thất bại. Vui lòng thử lại!";
            toast.error(errorMsg);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCloseCart = () => {
        dispatch(closeCart());
    };

    return (
        <Modal isOpen={isCartOpen} toggle={handleCloseCart} centered>
            <ModalHeader toggle={handleCloseCart}>
                Danh sách sách đã chọn mượn ({cartItems ? cartItems.length : 0})
            </ModalHeader>

            <ModalBody>
                {!cartItems || cartItems.length === 0 ? (
                    <p className="empty-msg">
                        Chưa có sách nào trong giỏ mượn.
                    </p>
                ) : (
                    <ul className="cart-list">
                        {cartItems.map((item) => (
                            <li key={item.id} className="cart-item">
                                <img
                                    src={`/img_book/${item.imageUrl}`}
                                    alt={item.title}
                                />
                                <div className="item-info">
                                    <h4>{item.title}</h4>
                                    <p>{item.author}</p>
                                </div>
                                <Button
                                    color="danger"
                                    size="sm"
                                    onClick={() =>
                                        dispatch(removeFromCart(item.id))
                                    }
                                >
                                    Xóa
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </ModalBody>

            <ModalFooter>
                <Button
                    color="secondary"
                    onClick={handleCloseCart}
                    disabled={submitting}
                >
                    Đóng
                </Button>
                <Button
                    color="success"
                    onClick={handleCreateBorrow}
                    disabled={
                        submitting || !cartItems || cartItems.length === 0
                    }
                >
                    {submitting ? "Đang xử lý..." : "Xác nhận mượn sách"}
                </Button>
            </ModalFooter>
        </Modal>
    );
}
