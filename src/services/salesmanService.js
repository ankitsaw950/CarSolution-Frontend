import axios from "./axiosInstance.js";

export const getAllPost = async () => axios.get("/salesperson/all-posts");
export const getSalesmanPost = async () => axios.get(`/salesperson/available-posts`);


export const placeBid = async (postId ,bidAmount) => axios.post(`/salesperson/place-bid/${postId}`, { amount: bidAmount });
export const updateBid = async (postId, bidAmount) => axios.put(`/salesperson/update-bid/${postId}`, { amount: bidAmount });