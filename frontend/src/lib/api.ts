/**
 * Single REST surface to the NestJS backend (FSD §2.1).
 *
 * Server Components call this directly; Client Components call it through
 * TanStack Query. Auth cookies are forwarded so the same helper works for both
 * guest and registered flows.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type ApiRequestInit = Omit<RequestInit, 'body'> & {
  body?: unknown;
  /** ISR window in seconds; omit for uncached (dynamic) reads. */
  revalidate?: number;
};

export async function apiFetch<T>(
  path: string,
  { body, revalidate, headers, ...init }: ApiRequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    ...(revalidate === undefined
      ? { cache: init.cache ?? 'no-store' }
      : { next: { revalidate } }),
  });

  const payload = response.headers
    .get('content-type')
    ?.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === 'object' && payload !== null && 'message' in payload
        ? String((payload as { message: unknown }).message)
        : `Request failed with status ${response.status}`;
    throw new ApiError(response.status, message, payload);
  }

  return payload as T;
}

export type HealthResponse = {
  status: 'ok' | 'degraded';
  dependencies: { postgres: string; redis: string };
  timestamp: string;
};

export function getHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/health');
}
