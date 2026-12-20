import React, { useEffect, useState } from "react";
import { Row, Col, Card, CardBody, Spinner } from "reactstrap";
import { getUsersPageAPI } from "../../../API/UserApi";
import { getBooksPageAPI } from "../../../API/BookApi";
import { getCountBorrowedBook } from "../../../API/BorrowAPI";

export default function DashboardStatCards() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalBooks: 0,
        processingCount: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const [userRes, bookRes, borrowRes] = await Promise.all([
                    getUsersPageAPI({ page: 0, size: 1 }),
                    getBooksPageAPI({ page: 0, size: 1 }),
                    getCountBorrowedBook(),
                ]);

                setStats({
                    totalUsers: userRes?.totalElements || 0,
                    totalBooks: bookRes?.totalElements || 0,
                    processingCount: borrowRes || 0,
                });
            } catch (error) {
                console.error("Lỗi lấy dữ liệu StatCards:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statItems = [
        {
            title: "Tổng số người dùng",
            value: stats.totalUsers,
            icon: "👤",
        },
        {
            title: "Tổng số đầu sách",
            value: stats.totalBooks,
            icon: "📑",
        },
        {
            title: "Yêu cầu & Đang mượn (đang xử lý)",
            value: stats.processingCount,
            icon: "📋",
        },
    ];

    return (
        <Row className="g-3 mb-4">
            {statItems.map((item, index) => (
                <Col key={index} xs={12} md={4}>
                    <Card className="border-0 shadow-sm rounded-3 h-100 bg-white">
                        <CardBody className="p-4">
                            <span className="text-muted small d-block mb-2">
                                {item.title}
                            </span>
                            <div className="d-flex align-items-center gap-2">
                                <span className="fs-3 text-secondary">
                                    {item.icon}
                                </span>
                                <h2 className="fw-bold mb-0">
                                    {loading ? (
                                        <Spinner size="sm" color="secondary" />
                                    ) : (
                                        item.value
                                    )}
                                </h2>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
