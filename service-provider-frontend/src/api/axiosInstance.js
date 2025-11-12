// src/api/axiosInstance.js
import axios from "axios";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // Change to your backend
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // send/receive httpOnly refresh cookie
});

// Optional: automatically attach JWT if available
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401s by attempting a refresh once
let isRefreshing = false;
let pendingRequestsQueue = [];

function onRefreshed(newToken) {
  pendingRequestsQueue.forEach((cb) => cb(newToken));
  pendingRequestsQueue = [];
}

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config || {};
    const status = error.response?.status;
    const hasToken = !!localStorage.getItem("accessToken");
    const reqUrl = (originalRequest.url || "").toString();

    // Do not attempt refresh if:
    // - No access token exists locally (e.g., after logout)
    // - Request targets auth endpoints (login/register/refresh/logout)
    const isAuthEndpoint = /\/auth\/(login|register|refresh|logout)/.test(
      reqUrl
    );

    if (
      status === 401 &&
      hasToken &&
      !isAuthEndpoint &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          pendingRequestsQueue.push((token) => {
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(axiosInstance(originalRequest));
          });
        });
      }

      isRefreshing = true;
      try {
        const { data } = await axios.post(
          `${axiosInstance.defaults.baseURL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken = data?.accessToken;
        if (newToken) {
          localStorage.setItem("accessToken", newToken);
          onRefreshed(newToken);
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        }
      } catch (refreshErr) {
        // Refresh failed: clear auth and redirect to login
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
        if (typeof window !== "undefined") {
          window.location.href = "/";
        }
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
