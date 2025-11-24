

import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
});

// Request interceptor to handle content type
axiosInstance.interceptors.request.use((config) => {
  // Don't set Content-Type for FormData - let the browser set it automatically
  // with the proper boundary parameter
  if (!(config.data instanceof FormData)) {
    config.headers["Content-Type"] = "application/json";
  }
  config.headers["Accept"] = "application/json";
  
  // Add authorization token if available
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default axiosInstance;