import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../services/authService";
import { toast } from "react-toastify";

const Signup = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const registerHandler = async (e) => {
        e.preventDefault();
        console.log("Registration details:", {
            fullName,
            email,
            password,
            confirmPassword,
        });

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        try {
            const res = await signup({ fullName, email, password });
            if (res.status === 200) {
                console.log("Registration successful:", res.data);
                setFullName("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
                setError("");
                toast.success(
                    " Verify your email by clicking on the link sent to your email,before logging in."
                );
                navigate("/login");
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                toast.error("User already exists. Please login.");
            } else if (error.response && error.response.status === 400) {
                toast.error(
                    err.response.data.error ||
                        "Invalid input. Please check your details."
                );
            }
        }
    };
    return (
        <div className="flex items-center justify-center h-screen w-full bg-[#212121] p-4">
            {/* Gradient Card Container */}
            <div className="bg-gradient-to-br h-[85%] flex flex-col items-center justify-center from-green-400 to-blue-500 rounded-2xl p-[0px] transition-all duration-300 hover:shadow-[0_0_30px_1px_rgba(0,255,117,0.3)]">
                {/* Inner Card */}
                <div className="bg-[#171717] h-full w-full rounded-xl transition-all duration-200 hover:rounded-2xl hover:scale-[0.98]">
                    {/* Form */}
                    <form
                        onSubmit={registerHandler}
                        className="flex flex-col justify-between h-full px-8 py-6 max-w-md mx-auto text-lg"
                    >
                        {/* Heading */}
                        <p className="text-white text-center text-xl pt-6">
                            Sign Up
                        </p>

                        <div className="flex flex-col gap-4">
                            {/* Full Name */}
                            <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border border-black">
                                <svg
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                    className="w-5 h-5 text-white"
                                >
                                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0-0.001-6.001A3 3 0 0 0 8 8z" />
                                </svg>
                                <input
                                    value={fullName}
                                    onChange={(e) =>
                                        setFullName(e.target.value)
                                    }
                                    type="text"
                                    required
                                    className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                    placeholder="Full Name"
                                    autoComplete="off"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border border-black">
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                    className="w-5 h-5 text-white"
                                >
                                    <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z" />
                                </svg>
                                <input
                                    type="email"
                                    value={email}
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                    placeholder="Email"
                                    autoComplete="off"
                                />
                            </div>

                            {/* Password */}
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
                                    value={password}
                                    required
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                    placeholder="Password"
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
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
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

                        {/* Register Button */}
                        <div className="flex flex-col items-center mt-6">
                            <button
                                type="submit"
                                disabled={
                                    !fullName ||
                                    !email ||
                                    !password ||
                                    !confirmPassword
                                }
                                className="w-full px-4 py-2 bg-[#212121] text-white rounded-md transition-colors hover:bg-black disabled-login-btn mb-6"
                            >
                                Register
                            </button>
                            <Link
                                to="/login"
                                className="text-sm text-blue-400 hover:underline"
                            >
                                Already have an account? Login
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;
