import React from "react";
import { Table, Button } from "reactstrap";

const img_user = "/img_user/";
const DEFAULT_AVATAR = `${img_user}default-user.jpg`;

export default function UserTable(props) {
    const { users = [], onEdit, onDelete } = props;
    return (
        <Table responsive bordered hover align="middle" className="text-center">
            <thead className="table-light">
                <tr>
                    <th>ID</th>
                    <th>Ảnh đại diện</th>
                    <th>Username</th>
                    <th>Họ và tên</th>
                    <th>Email</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                {users.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="text-center text-muted py-4">
                            Không tìm thấy dữ liệu người dùng
                        </td>
                    </tr>
                ) : (
                    users.map((user) => (
                        <tr key={user.id}>
                            <td className="fw-bold">#{user.id}</td>
                            <td>
                                <img
                                    src={
                                        user.avatarUrl
                                            ? `${img_user}${user.avatarUrl}`
                                            : DEFAULT_AVATAR
                                    }
                                    alt={user.username}
                                    style={{
                                        width: "45px",
                                        height: "45px",
                                        objectFit: "cover",
                                        borderRadius: "50%",
                                        border: "1px solid #dee2e6",
                                    }}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = DEFAULT_AVATAR;
                                    }}
                                />
                            </td>
                            <td className="fw-semibold">{user.username}</td>
                            <td className="text-start">{user.fullName}</td>
                            <td className="text-start">{user.email}</td>

                            <td>
                                <div className="d-flex justify-content-center gap-2">
                                    <Button
                                        color="warning"
                                        size="sm"
                                        onClick={() => onEdit(user)}
                                    >
                                        Sửa
                                    </Button>
                                    <Button
                                        color="danger"
                                        size="sm"
                                        onClick={() => onDelete(user.id)}
                                    >
                                        Xóa
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </Table>
    );
}
