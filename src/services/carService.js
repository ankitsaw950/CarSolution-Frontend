import axios from "./axiosInstance.js";

export const addCar = async (formData) => axios.post("/car/add",formData)

export const getAllcars = async() => axios.get("/car/all")
export const updateCar = async(id ,formData) => axios.patch(`/car/update/${id}`,formData)