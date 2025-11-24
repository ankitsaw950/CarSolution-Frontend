import axios from "./axiosInstance.js";

export const login = async (data) => axios.post("/user/login", data);
export const logout = async () => axios.post("/user/logout");
export const signup = async (data) => axios.post("/user/register", data);
export const requestResetPassword = async (data) => axios.post('/user/request-reset-password',data);
export const resetPassword = async (data)=> axios.post('/user/reset-password',data)