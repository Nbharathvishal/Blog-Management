export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  publish_date: string;
  created_at: string;
  updated_at: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: PaginationMeta;
  errors?: Array<{ field: string; message: string }>;
}

export interface BlogFormValues {
  title: string;
  description: string;
  publish_date: string;
  image: File | null;
}
