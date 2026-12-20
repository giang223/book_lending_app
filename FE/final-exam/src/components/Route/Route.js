import { Route, Routes } from "react-router-dom";
import Home from "../../pages/member/Home/Home";
import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";
import UserProfilePage from "../../pages/member/Home/UserProfilePage";
import AppLayout from "../../containers/layout/AppLayout";
import UserBorrowHistoryPage from "../../pages/member/Home/UserBorrowHistoryPage";
import BookDetailPage from "../../pages/member/Home/BookDetailPage";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../../containers/layout/AdminLayout";
import BookPage from "../../pages/admin/BookPage";
import UserPage from "../../pages/admin/UserPage";
import BorrowPage from "../../pages/admin/BorrowPage";
import DashboardPage from "../../pages/admin/DashboardPage";

let routes = (
    <Routes>
        <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="/borrow" element={<UserBorrowHistoryPage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="books" element={<BookPage />} />
                <Route path="users" element={<UserPage />} />
                <Route path="borrows" element={<BorrowPage />} />
            </Route>
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
    </Routes>
);

export { routes };
