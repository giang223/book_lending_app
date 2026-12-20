import React from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { Outlet } from "react-router-dom";
import AdminHeader from "../../components/admin/AdminHeader";
function AdminLayout() {
    return (
        <div className="d-flex" style={{ minHeight: "100vh" }}>
            <AdminSidebar />

            <div
                className="flex-grow-1 d-flex flex-column bg-light"
                style={{ overflowX: "hidden" }}
            >
                <AdminHeader />
                <main className="p-4 flex-grow-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
