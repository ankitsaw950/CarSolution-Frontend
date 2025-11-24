import axios from "./axiosInstance.js";

export const getAllPost = async () => axios.get("/admin/posts");
export const getPostWithAllBids  = async (postId) => axios.get(`/admin/posts/${postId}/bids`);
export const deletePost = async (postId) => axios.delete(`/admin/posts/${postId}`);
export const getAllSalespersons = async () => axios.get("/admin/salespersons");
export const getPendingApprovals = async()=> axios.get("/admin/pending-approvals")
export const approveSalesperson = async(postId) => axios.post(`/admin/approve-salesperson/${postId}`)
export const rejectSalesperson = async(postId) => axios.post(`/admin/reject-salesperson/${postId}`)
export const getAllEditors = async()=>  axios.get("/admin/editors")

export const createEditor = async(data) => axios.post("/admin/create-editor",data)
export const deleteEditor = async(editorId) =>axios.delete(`admin/editor/${editorId}`)