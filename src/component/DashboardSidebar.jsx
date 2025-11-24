import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { TbLayoutDashboard, TbUserBolt } from "react-icons/tb";
import { IoIosAddCircleOutline } from "react-icons/io";
import { GoPackage } from "react-icons/go";
import { LuFileText, LuFilePlus } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { MdOutlineLogout } from "react-icons/md";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth"; // Make sure this hook returns `user`
import { logout } from "../services/authService"; // Your logout API
import { setAuth } from "@/store/authSlice";

const DashboardSidebar = ({ isSideBarOpen, setIsSideBarOpen }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setIsSideBarOpen(false);
        }
    };

    const logoutHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await logout();
            dispatch(setAuth(null));
            if (res.status === 200) {
                toast.success("Logout successful!");
                navigate("/");
            }
        } catch (error) {
            console.error("Logout failed:", error);
            toast.error("Logout failed. Please try again later.");
        }
    };

    // Role-based nav items
    const navItems = {
        admin: [
            { to: "/admin/posts", label: "Posts", icon: <LuFileText /> },
            {
                to: "/admin/salesman-list",
                label: "Salesmen",
                icon: <TbUserBolt />,
            },
            { to: "/admin/editor-list", label: "Editors", icon: <FiUsers /> },
            { to: "/admin/pending-list", label: "Pending Requests", icon: <LuFileText /> },
            { to: "/admin/car-list", label: "Car List", icon:<IoIosAddCircleOutline /> },
        ],
        salesman: [
            {
                to: "/salesman/all-posts",
                label: "All Posts",
                icon: <LuFileText />,
            },
            {
                to: "/salesman/your-posts",
                label: "Your Field Posts",
                icon: <GoPackage />,
            },
        ],
        editor: [
            { to: "/editor/add-post", label: "Add Post", icon: <LuFilePlus /> },
            {
                to: "/editor/see-posts",
                label: "See Posts",
                icon: <LuFileText />,
            },
        ],
    };

    const links = navItems[user?.role] || [];

    return (
        <aside
            className={`absolute z-200 top-0 left-0 h-screen md:static bg-[#030b16] ${
                isSideBarOpen ? "w-64" : "w-0"
            } text-white flex flex-col overflow-hidden transition-all ease-in-out delay-75 duration-300`}
        >
            <div className="h-22 pb-5 w-full font-black text-2xl border-b border-gray-700">
                <img
                    src="/logo.png"
                    className="h-full w-full object-contain scale-250"
                    alt="Logo"
                />
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {links.map((item, index) => (
                    <Link
                        key={index}
                        to={item.to}
                        onClick={handleLinkClick}
                        className="hover:bg-gray-500 rounded px-2 flex items-center justify-start gap-x-3 text-lg py-3"
                    >
                        <span className="text-xl">{item.icon}</span>{" "}
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-700 space-y-3">
                <button
                    className="w-full text-lg bg-gray-500  hover:bg-gray-600 hover:text-white flex items-center justify-center gap-x-5 py-2 rounded transition cursor-pointer"
                    onClick={logoutHandler}
                >
                    <span className="inline-block text-xl ">
                        <MdOutlineLogout />
                    </span>
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default DashboardSidebar;
