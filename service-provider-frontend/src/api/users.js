// frontend/src/api/users.js
import axiosInstance from "./axiosInstance.js";

export const fetchMyProfile = async (token) => {
  const { data } = await axiosInstance.get(`/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const updateMyProfile = async (payload, token) => {
  const { data } = await axiosInstance.put(`/users/me`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data; // { message, user }
};

export const changeMyPassword = async (payload, token) => {
  const { data } = await axiosInstance.put(`/users/me/password`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data; // { message }
};
