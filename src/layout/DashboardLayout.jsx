import React, { useState } from "react";
import DashboardSidebar from "../component/DashboardSidebar";
import DashboardNavbar from "../component/DashboardNavbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
    const [isNotiOpen, setIsNotiOpen] = useState(false);
    const [isSideBarOpen, setIsSideBarOpen] = useState(
        () => window.innerWidth >= 768
    );
    const sidebarWidth = isSideBarOpen ? "16rem" : "0";
    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setIsSideBarOpen(false);
        }
    };
    return (
        <div className="flex h-auto lg:h-screen w-screen overflow-x-hidden relative">
            <DashboardSidebar
                setIsSideBarOpen={setIsSideBarOpen}
                isSideBarOpen={isSideBarOpen}
            />
            <div
                style={{
                    width: `calc(100vw - ${sidebarWidth})`,
                }}
                className="flex flex-col flex-1"
                onClick={handleLinkClick}
            >
                <DashboardNavbar
                    setIsNotiOpen={setIsNotiOpen}
                    setIsSideBarOpen={setIsSideBarOpen}
                />
                <main className="productList relative w-[100%] box-border p-3 sm:p-10 bg-[#F6F6F6] h-full overflow-y-auto ">
                    <Outlet /> {/* renders nested admin pages */}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
