import storageUtil from "@/ui/storage";
import axios from "axios";
import { API } from "./api";
let accessToken: string | null = null;
let refreshTokenStorage: string | null = null;

// Prefetch tokens from storage (warning: may not complete before first call)
(async () => {
  accessToken = await storageUtil.getItem("token");
  refreshTokenStorage = await storageUtil.getItem("refreshToken");
})();
// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: API, // Set your base URL
  timeout: 10000 // Optional: Timeout for requests,
});

// Add a request interceptor to include the token
axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await storageUtil.getItem("token"); // Get token from storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.withCredentials = true;
      // Attach token
    } else {
      config.withCredentials = true;
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else if (refreshTokenStorage) {
      config.headers.Authorization = `Bearer ${refreshTokenStorage}`;
    } else {
      config.withCredentials = true;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error); // Handle request errors
  }
);

// Add a response interceptor to handle token refresh
axiosInstance.interceptors.response.use(
  (response) => {
    return response; // Return response directly if successful
  },
  async (error) => {
    const originalRequest = error.config;

    // If the error is due to token expiration
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Mark the request to prevent infinite loops

      try {
        const refreshtoken = await storageUtil
          .getItem("refreshToken")
          .then((res) => res);
        const response = await axios.post(
          `${API}auth/refresh-token`,
          {
            userId: "",
            refreshToken: refreshtoken // Send refresh token to server
          },
          {
            withCredentials: true
          }
        );

        // Update tokens in storage
        await storageUtil.setItem("accessToken", response.data.accessToken);
        await storageUtil.setItem("refreshToken", response.data.refreshToken);

        // Retry the original request with the new access token
        axiosInstance.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`;
        originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error); // Reject errors not related to token expiration
  }
);

export default axiosInstance;
