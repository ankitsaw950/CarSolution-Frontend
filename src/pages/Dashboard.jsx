import { div } from "framer-motion/client";
import React from "react";
import { logout } from "../services/authService";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setAuth } from "../store/authSlice";
import { toast } from "react-toastify";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logoutHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await logout();
      dispatch(setAuth(null))
      if (res.status === 200) {
        toast.success("Logout successful!");
        navigate('/')
      }
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again later.");
    }
  }
    return (
        <div className="bg-black h-screen w-full text-white">
          <button onClick={logoutHandler} className="p-4" >Logout</button>
            <div className=" h-full flex items-center justify-center text-white">
                Dashboard page
            </div>
        </div>
    );
};

export default Dashboard;
