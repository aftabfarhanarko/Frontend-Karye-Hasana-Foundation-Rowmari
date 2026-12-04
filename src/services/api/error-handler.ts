import axios from "axios";

export interface ApiPaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiSuccessEnvelope<T> {
  success: true;
  message: string;
  data: T;
  meta?: ApiPaginationMeta | null;
}

export interface ApiErrorEnvelope {
  success: false;
  message: string | string[];
  errors?: string[];
  statusCode?: number;
}

export function extractApiErrorMessage(
  error: unknown,
  fallback = "সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
): string {
  if (axios.isAxiosError<ApiErrorEnvelope>(error)) {
    const data = error.response?.data;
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
