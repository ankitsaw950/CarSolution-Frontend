import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { resetPassword } from "../services/authService"; // Make sure this function exists in your backend service

const ResetPassword = () => {
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { token } = useParams(); 
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            const res = await resetPassword({ newPassword, token });
            if (res.status === 200) {
                toast.success("Password changed successfully!");
                navigate("/login");
            }
        } catch (err) {
            console.error("Reset error:", err);
            toast.error("Invalid or expired link.");
        }
    };

    return (
        <div className="flex items-center justify-center h-screen w-full bg-[#212121] p-4">
            {/* Gradient Card Container */}
            <div className="bg-gradient-to-br h-[70%] flex flex-col items-center justify-center from-green-400 to-blue-500 rounded-2xl p-[0px] transition-all duration-300 hover:shadow-[0_0_30px_1px_rgba(0,255,117,0.3)]">
                {/* Inner Card */}
                <div className="bg-[#171717] h-full w-full rounded-xl transition-all duration-200 hover:rounded-2xl hover:scale-[0.98]">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col justify-between h-full px-8 py-6 max-w-md mx-auto text-lg"
                    >
                        <p className="text-white text-center text-xl pt-6">
                            Reset Password
                        </p>

                        <div className="flex flex-col gap-4">
                            {/* New Password */}
                            <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border border-black">
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                    className="w-5 h-5 text-white"
                                >
                                    <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                                </svg>
                                <input
                                    type="password"
                                    required
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                    placeholder="New Password"
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border border-black">
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                    className="w-5 h-5 text-white"
                                >
                                    <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                                </svg>
                                <input
                                    type="password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                    placeholder="Confirm Password"
                                />
                            </div>

                            {error && (
                                <div className="text-red-500 text-sm mt-2">
                                    {error}
                                </div>
                            )}
                        </div>

                        {/* Change Password Button */}
                        <div className="flex flex-col items-center mt-6">
                            <button
                                type="submit"
                                className="w-full px-4 py-2 bg-[#212121] text-white rounded-md transition-colors hover:bg-black mb-6"
                            >
                                Change Password
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
