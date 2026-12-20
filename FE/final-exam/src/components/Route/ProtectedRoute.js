import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ allowedRole = "ADMIN" }) {
    const { user, token } = useSelector((state) => state.auth);

    const localUser = JSON.parse(localStorage.getItem("user") || "null");
    const localToken = localStorage.getItem("token");

    const currentToken = token || localToken;
    const currentUser = user || localUser;

    if (!currentToken || !currentUser) {
        return <Navigate to="/login" replace />;
    }

    const userRole = currentUser?.role || currentUser?.user?.role;

    if (userRole !== allowedRole) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
