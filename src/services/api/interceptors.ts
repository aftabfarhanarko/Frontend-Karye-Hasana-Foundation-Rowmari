import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import { API_ENDPOINTS } from "./endpoints";
import type { ApiErrorEnvelope, ApiSuccessEnvelope } from "./error-handler";

const CSRF_STORAGE_KEY = "kjfr_admin_csrf_token";
const STATE_CHANGING_METHODS = new Set(["POST", "PATCH", "PUT", "DELETE"]);

let inMemoryCsrfToken: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
let onUnauthorizedCallback: (() => void) | null = null;

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

function generateRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `kjfr-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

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

async function performTokenRefresh(baseUrl: string): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<ApiSuccessEnvelope<{ csrfToken: string; accessTokenExpiresIn: string }>>(
        `${baseUrl}${API_ENDPOINTS.admin.auth.refresh}`,
        {},
        {
          withCredentials: true,
          headers: {
            "X-Request-Id": generateRequestId(),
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

export function attachInterceptors(client: AxiosInstance, baseUrl: string) {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const method = config.method?.toUpperCase() ?? "GET";

    if (!config.headers.has("X-Request-Id")) {
      config.headers.set("X-Request-Id", generateRequestId());
    }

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

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiErrorEnvelope>) => {
      const originalRequest = error.config as RetryableRequestConfig | undefined;
      const status = error.response?.status;
      const url = originalRequest?.url ?? "";

      const isAdminEndpoint = url.includes("/admin/");
      const isAuthEndpoint =
        url.includes(API_ENDPOINTS.admin.auth.login) ||
        url.includes(API_ENDPOINTS.admin.auth.refresh) ||
        (url.includes(API_ENDPOINTS.admin.auth.me) && !getCsrfToken());

      if (
        status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        isAdminEndpoint &&
        !isAuthEndpoint
      ) {
        originalRequest._retry = true;
        try {
          const nextCsrf = await performTokenRefresh(baseUrl);
          if (
            nextCsrf &&
            STATE_CHANGING_METHODS.has(originalRequest.method?.toUpperCase() ?? "GET")
          ) {
            originalRequest.headers.set("X-CSRF-Token", nextCsrf);
          }
          return client(originalRequest);
        } catch {
          onUnauthorizedCallback?.();
          return Promise.reject(error);
        }
      }

      return Promise.reject(error);
    },
  );
}
