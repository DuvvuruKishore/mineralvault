import { FetchError } from './fetchError';

export interface FetchClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, body?: unknown, options?: RequestInit): Promise<T>;
  put<T>(url: string, body?: unknown, options?: RequestInit): Promise<T>;
  delete<T>(url: string, options?: RequestInit): Promise<T>;
}

function createFetchClient(): FetchClient {
  async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const controller = new AbortController();
    const timeout = 10000;
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        const body = await response.text();
        throw new FetchError(response.status, response.statusText, body);
      }

      return (await response.json()) as T;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return {
    get: <T>(url: string, options?: RequestInit) =>
      request<T>(url, { ...options, method: 'GET' }),
    post: <T>(url: string, body?: unknown, options?: RequestInit) =>
      request<T>(url, { ...options, method: 'POST', body: JSON.stringify(body) }),
    put: <T>(url: string, body?: unknown, options?: RequestInit) =>
      request<T>(url, { ...options, method: 'PUT', body: JSON.stringify(body) }),
    delete: <T>(url: string, options?: RequestInit) =>
      request<T>(url, { ...options, method: 'DELETE' }),
  };
}

export const fetchClient = createFetchClient();
