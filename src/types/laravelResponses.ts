// Generic paginated response type when fetching data from a paginated Laravel API
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  message: string;
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number | null;
    to: number | null;
  };
}

// Generic API response type for non-paginated data (array of items)
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T[];
}

// Generic API response type for single item operations (create, update, fetch single)
export interface SingleApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Generic API response type for error responses
export interface ErrorApiResponse {
  success: boolean;
  message: string;
  errors: Record<string, any>;
}