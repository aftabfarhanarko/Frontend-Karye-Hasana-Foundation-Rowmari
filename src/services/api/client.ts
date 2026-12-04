import axios from "axios";
import { attachInterceptors } from "./interceptors";

export const UPSTREAM_API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "https://kjfr-api.onrender.com/api/v1";

export const API_BASE_URL =
  typeof window !== "undefined" ? "/api/v1" : UPSTREAM_API_BASE;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

attachInterceptors(apiClient, API_BASE_URL);
