const STATUS_CONFIG = {
    PENDING: {
        label: "Chờ duyệt",
        badgeClass: "primary",
        color: "#0d6efd",
    },
    APPROVED: {
        label: "Đã duyệt",
        badgeClass: "info",
        color: "#0dcaf0",
    },
    BORROWED: {
        label: "Đang mượn",
        badgeClass: "warning",
        color: "#ffc107",
    },
    OVERDUE: {
        label: "Quá hạn",
        badgeClass: "danger",
        color: "#dc3545",
    },
    RETURNED: {
        label: "Đã trả",
        badgeClass: "success",
        color: "#198754",
    },
    REJECTED: {
        label: "Bị từ chối",
        badgeClass: "danger",
        color: "#dc3545",
    },
    CANCELLED: {
        label: "Đã hủy",
        badgeClass: "secondary",
        color: "#6c757d",
    },
    LOST: {
        label: "Làm mất",
        badgeClass: "dark",
        color: "#212529",
    },
};

export const checkIsOverdue = (dueDate, status) => {
    if (!dueDate || status !== "BORROWED") return false;
    const today = new Date().toISOString().split("T")[0];
    return dueDate < today;
};

export const isRecordOverdue = (record) => {
    if (!record || record.status !== "BORROWED") return false;
    const today = new Date().toISOString().split("T")[0];
    return record.details?.some(
        (item) =>
            item.status === "BORROWED" && item.dueDate && item.dueDate < today,
    );
};

export const getStatusMeta = (status) => {
    return (
        STATUS_CONFIG[status] || {
            label: status || "Không xác định",
            badgeClass: "secondary",
            color: "#6c757d",
        }
    );
};
