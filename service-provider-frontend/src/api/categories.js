import axiosInstance from "./axiosInstance.js";

/* export const getCategories = async () => {
  const { data } = await axiosInstance.get("/categories");
  return data;
};
 */

export const getCategories = async () => {
  const res = await axiosInstance.get("/categories");
  return res.data;
};

export const fetchCategoryBySlug = async (slug) => {
  const res = await axiosInstance.get(`/categories/${slug}`);
  return res.data;
};
