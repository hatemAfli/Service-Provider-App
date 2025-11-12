// frontend/api/favorites.js
import axios from "axios";

import axiosInstance from "./axiosInstance.js";

export const addFavoriteProvider = async (providerId, token) => {
  const res = await axiosInstance.post(
    "/favorites",
    { providerId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const getFavorites = async (token) => {
  const res = await axiosInstance.get("/favorites", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const removeFavoriteProvider = async (providerId, token) => {
  const res = await axiosInstance.delete(`/favorites/${providerId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
