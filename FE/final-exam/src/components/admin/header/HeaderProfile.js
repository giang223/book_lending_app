import React from "react";
import { useSelector } from "react-redux";
import { Badge } from "reactstrap";

function HeaderProfile() {
    const { user } = useSelector((state) => state.auth);
    const username = user?.username || "Admin";
    const role = user?.role || "ADMIN";
    return (
        <div className="d-flex align-items-center gap-3 border-start ps-4">
            <div className="text-end">
                <div className="fw-bold text-dark lh-1 mb-1">{username}</div>
                <Badge color="primary" pill className="px-2">
                    {role}
                </Badge>
            </div>
        </div>
    );
}

export default HeaderProfile;
