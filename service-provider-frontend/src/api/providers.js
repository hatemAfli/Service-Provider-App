import axiosInstance from "./axiosInstance.js";

// Get providers by service
export const fetchProvidersByService = async (serviceId) => {
  const res = await axiosInstance.get(`/providers/service/${serviceId}`);
  return res.data;
};
// Get providers by id
export const fetchProviderById = async (providerId) => {
  const res = await axiosInstance.get(`/providers/${providerId}`);
  return res.data;
};
