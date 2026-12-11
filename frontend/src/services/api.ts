const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1';

const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/v1\/?$/, '');

export function getImageUrl(relativePath: string): string {
  if (!relativePath) return '';
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath;
  }
  return `${BACKEND_ORIGIN}${relativePath.startsWith('/') ? '' : '/'}${relativePath}`;
}

export class ApiError extends Error {
  status: number;
  errors: Array<{ field: string; message: string }>;

  constructor(
    message: string,
    status: number,
    errors: Array<{ field: string; message: string }> = []
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    cache: 'no-store',
  });

  let payload: any = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    throw new ApiError(
      payload?.message || `Request failed with status ${response.status}`,
      response.status,
      payload?.errors || []
    );
  }

  return payload as T;
}
