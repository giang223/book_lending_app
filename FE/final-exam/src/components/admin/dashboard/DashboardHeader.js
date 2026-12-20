import React from "react";

export default function DashboardHeader({ title = "Thống kê nâng cao" }) {
    return (
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold mb-0 text-dark">{title}</h3>
        </div>
    );
}
