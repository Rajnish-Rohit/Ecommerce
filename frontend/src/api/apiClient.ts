import axios from "axios";

// Retrieve the base URL from Vite's env configuration or use a fallback mock luxury domain
const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) || "https://ecommerce-cyan-mu-16.vercel.app/api/v1";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor logic for debugging API calls in developer mode
if (import.meta.env.DEV) {
  apiClient.interceptors.request.use((config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, config.data || "");
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => {
      console.log(`[API Response] ${response.status} ${response.config.url}`, response.data);
      return response;
    },
    (error) => {
      console.error(`[API Error] ${error.response?.status || error.message} ${error.config?.url}`);
      return Promise.reject(error);
    }
  );
}
