export interface ApiErrorData {
  message?: string;
  code?: string | number;
  details?: Record<string, string>;
  field?: string;
  timestamp?: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface LoginResponse {
  token: string;
  user?: {
    id: string;
    username: string;
    email: string;
    role: {
      id: number;
      name: string;
    };
  };
}

export interface ErrorResponse {
  message: string;
  status: number;
  statusText: string;
  data: ApiErrorData;
}

export interface ApiError {
  message: string;
  status?: number;
  statusText?: string;
  data?: ApiErrorData;
}

export interface ValidationError extends ApiError {
  field?: string;
  code?: string;
}
