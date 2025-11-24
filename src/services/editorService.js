import axios from "./axiosInstance.js";

export const addPost = async (data) => axios.post("/editor/posts", data);

export const getPosts = async () => axios.get("/editor/posts");