import { Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import ResetPassword from "@/pages/ResetPassword";
import Signup from "@/pages/Signup";
import NotFound from "@/pages/NotFound";
import useAuth from "../hooks/useAuth";

import DashboardLayout from "../layout/DashboardLayout";

import SalesmanList from "@/pages/admin/SalesmanList";
import EditorList from "@/pages/admin/EditorList";
import AllPostsAdmin from "@/pages/admin/AllPosts";
import PendingList from "@/pages/admin/PendingList";

import AllPostsSalesman from "@/pages/salesman/AllPosts";
import BiddingPosts from "@/pages/salesman/BiddingPosts";

import AddPost from "@/pages/editor/AddPost";
import SeePost from "@/pages/editor/SeePost";
import VerificationFormModal from "../pages/salesman/VerificationFormModal";
import CarList from "../pages/admin/CarList";

// Add your other components/pages as needed...

const ProtectedRoute = ({ children }) => {
    const { isAuth } = useAuth();
    return isAuth ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
    const { isAuth } = useAuth();
    return !isAuth ? children : <Navigate to="/login" />;
};
const SalesmanRouteGuard = ({ children }) => {
    const { isAuth, user } = useAuth();

    // Not logged in? → Go to login
    if (!isAuth) return <Navigate to="/" />;

    // Logged in but not a salesman? → Allow
    if (user.role !== "salesman") return children;
    console.log("Salesman Route Guard: User is not verified");

    const isVerificationPage = location.pathname === "/salesman/verification";

    if (
        user.role === "salesman" &&
        !user.isVerifiedByAdmin &&
        !isVerificationPage
    ) {
        return <Navigate to="/salesman/verification" replace />;
    }
    console.log("Salesman Route Guard: User is verified");
    // Verified salesman → allow
    return children;
};

export default function AppRouter() {
    const { isAuth, user } = useAuth();
    console.log("User Role:", user?.role); // Debugging line to check user role
    return (
        <Routes>
            {/* PUBLIC HOME */}
            <Route
                path="/"
                element={isAuth ? <Navigate to={`/${user?.role}`} /> : <Home />}
            />

            {/* AUTH PAGES */}
            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                }
            />
            <Route path="/signup" element={<Signup />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* ADMIN DASHBOARD */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<AllPostsAdmin />} />
                <Route path="posts" element={<AllPostsAdmin />} />
                <Route path="salesman-list" element={<SalesmanList />} />
                <Route path="editor-list" element={<EditorList />} />
                <Route path="pending-list" element={<PendingList />} />
                <Route path="car-list" element = {<CarList/>}/>
            </Route>

            {/* SALESMAN DASHBOARD */}
            <Route
                path="/salesman"
                element={
                    <SalesmanRouteGuard>
                        <DashboardLayout />
                    </SalesmanRouteGuard>
                }
            >
                <Route index element={<AllPostsSalesman />} />
                <Route path="all-posts" element={<AllPostsSalesman />} />
                <Route path="your-posts" element={<BiddingPosts />} />
                <Route
                    path="verification"
                    element={<VerificationFormModal />}
                />
            </Route>

            {/* EDITOR DASHBOARD */}
            <Route
                path="/editor"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<AddPost />} />
                <Route path="add-post" element={<AddPost />} />
                <Route path="see-posts" element={<SeePost />} />
            </Route>

            {/* PROFILE */}
            {/* <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            /> */}

            {/* NOT FOUND */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
