import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import type { AxiosRequestConfig } from "axios";
import { apiClient, extractApiErrorMessage } from "@/services/api";

export interface AxiosBaseQueryArgs {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
}

export interface ApiQueryError {
  status?: number;
  message: string;
}

export const axiosBaseQuery =
  (): BaseQueryFn<AxiosBaseQueryArgs, unknown, ApiQueryError> =>
  async ({ url, method = "GET", data, params }) => {
    try {
      const result = await apiClient.request({
        url,
        method,
        data,
        params,
      });
      return { data: result.data };
    } catch (error) {
      const status =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof (error as { response?: { status?: number } }).response?.status === "number"
          ? (error as { response?: { status?: number } }).response?.status
          : undefined;
      return {
        error: {
          status,
          message: extractApiErrorMessage(error),
        },
      };
    }
  };

export const API_TAG_TYPES = [
  "AdminMe",
  "Summary",
  "Hero",
  "Funds",
  "PaymentMethods",
  "Donations",
  "Stories",
  "Activities",
  "Advisors",
  "Notices",
  "Gallery",
  "Committee",
  "Donors",
  "Financial",
  "Qard",
  "Sessions",
  "AuditLogs",
] as const;
