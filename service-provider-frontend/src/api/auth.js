// src/api/auth.js
import axiosInstance from "./axiosInstance.js";

export const loginUser = async (email, password) => {
  const { data } = await axiosInstance.post("/auth/login", { email, password });
  return data; // contains token, user info...
};

export const registerUser = async (formData) => {
  const { data } = await axiosInstance.post("/auth/register", formData);
  return data;
};

export const refreshToken = async () => {
  const { data } = await axiosInstance.post("/auth/refresh");
  return data;
};

export const logoutUser = async () => {
  const { data } = await axiosInstance.post("/auth/logout");
  return data;
};
