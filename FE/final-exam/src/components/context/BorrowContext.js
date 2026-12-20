import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useMemo,
} from "react";
import { getUserBorrowHistoryAPI } from "../../API/BorrowAPI";

const BorrowContext = createContext();

export function BorrowProvider({ children }) {
    const [borrowRecords, setBorrowRecords] = useState([]);
    const [loadingBorrow, setLoadingBorrow] = useState(false);

    const fetchBorrowHistory = async () => {
        setLoadingBorrow(true);
        try {
            const historyRes = await getUserBorrowHistoryAPI(0, 1000);
            const historyContent =
                historyRes?.data?.content || historyRes?.content || [];
            setBorrowRecords(historyContent);
        } catch (error) {
            console.error("Lỗi khi tải lịch sử mượn:", error);
        } finally {
            setLoadingBorrow(false);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            fetchBorrowHistory();
        }
    }, []);

    const borrowedBookIds = useMemo(() => {
        const ids = new Set();
        borrowRecords.forEach((record) => {
            if (record.details && Array.isArray(record.details)) {
                record.details.forEach((detail) => {
                    if (detail.status === "BORROWED") {
                        ids.add(detail.bookId);
                    }
                });
            }
        });
        return ids;
    }, [borrowRecords]);

    return (
        <BorrowContext.Provider
            value={{
                borrowedBookIds,
                fetchBorrowHistory,
                loadingBorrow,
            }}
        >
            {children}
        </BorrowContext.Provider>
    );
}

export const useBorrow = () => useContext(BorrowContext);
