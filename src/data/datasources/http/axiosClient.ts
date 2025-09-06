import axios from "axios";
import { getApiBaseUrl } from "../../../config/env";

export const axiosClient = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 15_000,
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    if (config.headers && typeof config.headers.set === "function") {
      config.headers.set("Authorization", `Bearer ${token}`);
    } else {
      (config.headers as any) = { ...(config.headers ?? {}), Authorization: `Bearer ${token}` };
    }
  }
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error?.response?.data?.message ?? error.message ?? "Unknown error";
    return Promise.reject(new Error(message));
  }
);