import axios from "axios";
import { V1_BASE_URL } from "../constant";

const v1AxiosInstance = axios.create({
  baseURL: V1_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

v1AxiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export { v1AxiosInstance };
