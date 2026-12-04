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
  message: string;
  errors?: string[];
  statusCode?: number;
}

