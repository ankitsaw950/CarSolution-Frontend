import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login, requestResetPassword } from "../services/authService";
import { setAuth } from "@/store/authSlice.js";
import { toast } from "react-toastify";
import { div } from "framer-motion/client";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
    const [resetEmail, setResetEmail] = useState("");
    const [message, setMessage] = useState("");

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };
    const dispatch = useDispatch();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validateEmail(email)) {
            alert("Please enter a valid email address");
            return;
        }

        console.log(
            "Login attempt with email:",
            email,
            "and password:",
            password
        );
        if (!email || !password) {
            alert("Email and password cannot be empty");
            return;
        }
        try {
            const res = await login({ email, password });
            if (res.status === 200) {
                console.log("Login successful:", res.data);
                dispatch(setAuth(res.data));
                setEmail("");
                setPassword("");
                toast.success("Login successful!");
                navigate("/");
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                toast.error("Invalid credentials");
            } else if (error.response && error.response.status === 400) {
                toast.error(
                    "Verify your email by click on the link sent to your email."
                );
            } else if (error.response && error.response.status === 500) {
                toast.error("Server error. Please try again later.");
            }
            console.error("Login failed:", error);
        }
    };

    const requestResetPasswordHandler = async (e) => {
        e.preventDefault();
        console.log(resetEmail);
        if (!resetEmail) {
            return;
        }
        try {
            const lastRequestTime = localStorage.getItem("lastPwResetRequest");
            const oneHourInMs = 3600000;

            if (
                lastRequestTime &&
                Date.now() - Number(lastRequestTime) < oneHourInMs
            ) {
                const remainingTime = Math.ceil(
                    (oneHourInMs - (Date.now() - Number(lastRequestTime))) /
                        60000
                );
                toast.error(
                    `Wait ${remainingTime} minutes before requesting again.`
                );
                return;
            }
            const res = await requestResetPassword({ email: resetEmail });
            if (res.status === 200) {
                setResetEmail("");
                toast.success(
                    "Please check your email for reset you password!"
                );
                setMessage(
                    `Check your email! Reset link sent to ${resetEmail}. Valid for 1 hour. `
                );
                localStorage.setItem(
                    "lastPwResetRequest",
                    Date.now().toString()
                );
            }
        } catch (error) {
            console.log("Error in request reset password:", error);
            toast.error("Please try after some time");
        }
    };
    console.log(message);
    return (
        <div className="flex items-center justify-center h-screen  w-full bg-[#212121] p-4">
            {/* Gradient Card Container */}
            <div className="bg-gradient-to-br h-[70%] flex flex-col items-center justify-center from-green-400 to-blue-500 rounded-2xl p-[0px] transition-all duration-300 hover:shadow-[0_0_30px_1px_rgba(0,255,117,0.3)]">
                {/* Inner Card */}
                <div className="bg-[#171717]  h-full  rounded-xl transition-all duration-200 hover:rounded-2xl hover:scale-[0.98]">
                    {/* Form */}
                    {!isResetPasswordOpen ? (
                        <form className="flex flex-col justify-between h-full  px-8 py-6 max-w-md mx-auto text-lg">
                            {/* Heading */}
                            <p className="text-white text-center text-xl pt-6">
                                Login
                            </p>

                            <div className="flex flex-col gap-4 ">
                                <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border-1 border-black ">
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
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                        className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                        placeholder="Email"
                                        autoComplete="off"
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border-1 border-black ">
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
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required={true}
                                        className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                        placeholder="Password"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col items-center ">
                                {/* Buttons */}
                                <div className="flex w-full items-center justify-between gap-2  ">
                                    <button
                                        onClick={handleLogin}
                                        type="submit"
                                        disabled={
                                            !validateEmail(email) || !password
                                        }
                                        className="px-8 py-1 w-1/2 bg-[#212121] text-white rounded-md transition-colors hover:bg-black disabled-login-btn"
                                    >
                                        Login
                                    </button>
                                    <Link
                                        to={"/signup"}
                                        type="button"
                                        className="px-8 w-1/2 py-1 bg-[#212121] text-white rounded-md transition-colors hover:bg-black"
                                    >
                                        Sign Up
                                    </Link>
                                </div>

                                {/* Forgot Password */}
                                <button
                                    onClick={() => setIsResetPasswordOpen(true)}
                                    type="button"
                                    className="mt-4 px-4 w-full py-1 bg-[#212121] text-white rounded-md transition-colors hover:bg-red-600 mx-auto mb-6"
                                >
                                    Forgot Password
                                </button>
                            </div>
                        </form>
                    ) : message ? (
                        <div className="flex flex-col justify-between h-full text-white  px-8 py-6 max-w-md mx-auto text-lg">
                            <p>{message}</p>
                        </div>
                    ) : (
                        <form
                            onSubmit={requestResetPasswordHandler}
                            className="flex flex-col justify-between h-full  px-8 py-6 max-w-md mx-auto text-lg"
                        >
                            {/* Heading */}
                            <p className="text-white text-center text-xl pt-6">
                                Request for Reset Password
                            </p>

                            <div className="flex flex-col gap-4 ">
                                <div className="flex items-center gap-3 rounded-full p-3 py-2 shadow-inner shadow-black border-1 border-black ">
                                    <svg
                                        viewBox="0 0 16 16"
                                        fill="currentColor"
                                        className="w-5 h-5 text-white"
                                    >
                                        <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z" />
                                    </svg>
                                    <input
                                        type="email"
                                        value={resetEmail}
                                        onChange={(e) =>
                                            setResetEmail(e.target.value)
                                        }
                                        required
                                        className="w-full bg-transparent border-none outline-none text-gray-300 placeholder-gray-300"
                                        placeholder="Email"
                                        autoComplete="off"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col items-center ">
                                {/* Forgot Password */}
                                <button
                                    type="submit"
                                    className="mt-4 px-4 w-full py-1 bg-[#212121] text-white rounded-md transition-colors hover:bg-green-600 mx-auto "
                                >
                                    Request
                                </button>
                                <button
                                    onClick={() =>
                                        setIsResetPasswordOpen(false)
                                    }
                                    type="button"
                                    className="mt-4 px-4 w-full py-1 bg-[#212121] text-white rounded-md transition-colors hover:bg-red-600 mx-auto mb-6"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
