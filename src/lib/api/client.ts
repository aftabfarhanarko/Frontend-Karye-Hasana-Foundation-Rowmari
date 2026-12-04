import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { ApiErrorEnvelope, ApiSuccessEnvelope } from "./types";

const UPSTREAM_API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "https://kjfr-api.onrender.com/api/v1";

export const API_BASE_URL =
  typeof window !== "undefined" ? "/api/v1" : UPSTREAM_API_BASE;

const CSRF_STORAGE_KEY = "kjfr_admin_csrf_token";
const STATE_CHANGING_METHODS = new Set(["POST", "PATCH", "PUT", "DELETE"]);

let inMemoryCsrfToken: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
let onUnauthorizedCallback: (() => void) | null = null;

export function setOnUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorizedCallback = handler;
}

export function setCsrfToken(token: string | null) {
  inMemoryCsrfToken = token;
  if (typeof window !== "undefined") {
    try {
      if (token) {
        window.sessionStorage.setItem(CSRF_STORAGE_KEY, token);
      } else {
        window.sessionStorage.removeItem(CSRF_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }
}

export function getCsrfToken(): string | null {
  if (inMemoryCsrfToken) return inMemoryCsrfToken;

  if (typeof window !== "undefined") {
    try {
      const stored = window.sessionStorage.getItem(CSRF_STORAGE_KEY);
      if (stored) {
        inMemoryCsrfToken = stored;
        return stored;
      }
    } catch {
      // Ignore storage errors
    }

    if (typeof document !== "undefined" && document.cookie) {
      const match = document.cookie.match(/(?:^|;\s*)rjf_csrf_token=([^;]+)/);
      if (match?.[1]) {
        const decoded = decodeURIComponent(match[1]);
        inMemoryCsrfToken = decoded;
        return decoded;
      }
    }
  }

  return null;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const method = config.method?.toUpperCase() ?? "GET";
  if (STATE_CHANGING_METHODS.has(method)) {
    const csrfToken = getCsrfToken();
    if (csrfToken) {
      config.headers.set("X-CSRF-Token", csrfToken);
    }
  }

  if (typeof FormData !== "undefined" && config.data instanceof FormData) {
    config.headers.delete("Content-Type");
  }

  return config;
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

async function performTokenRefresh(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<ApiSuccessEnvelope<{ csrfToken: string; accessTokenExpiresIn: string }>>(
        `${API_BASE_URL}/admin/auth/refresh`,
        {},
        {
          withCredentials: true,
          headers: {
            ...(getCsrfToken() ? { "X-CSRF-Token": getCsrfToken()! } : {}),
          },
        },
      )
      .then((res) => {
        const nextCsrf = res.data?.data?.csrfToken ?? null;
        if (nextCsrf) {
          setCsrfToken(nextCsrf);
        }
        return nextCsrf;
      })
      .catch((err) => {
        setCsrfToken(null);
        throw err;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorEnvelope>) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const status = error.response?.status;
    const url = originalRequest?.url ?? "";

    const isAdminEndpoint = url.includes("/admin/");
    const isAuthEndpoint =
      url.includes("/admin/auth/login") ||
      url.includes("/admin/auth/refresh") ||
      (url.includes("/admin/auth/me") && !getCsrfToken());

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      isAdminEndpoint &&
      !isAuthEndpoint
    ) {
      originalRequest._retry = true;
      try {
        const nextCsrf = await performTokenRefresh();
        if (nextCsrf && STATE_CHANGING_METHODS.has(originalRequest.method?.toUpperCase() ?? "GET")) {
          originalRequest.headers.set("X-CSRF-Token", nextCsrf);
        }
        return apiClient(originalRequest);
      } catch {
        onUnauthorizedCallback?.();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);

export function extractApiErrorMessage(
  error: unknown,
  fallback = "সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
): string {
  if (axios.isAxiosError<ApiErrorEnvelope>(error)) {
    const data = error.response?.data as
      | (ApiErrorEnvelope & { message?: string | string[] })
      | undefined;
    if (data?.errors && Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors.join(", ");
    }
    if (Array.isArray(data?.message) && data.message.length > 0) {
      return data.message.join(", ");
    }
    if (typeof data?.message === "string" && data.message) {
      return data.message;
    }
    if (error.message) {
      return error.message;
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
