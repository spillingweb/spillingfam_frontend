export interface ApiErrorResponse {
  message?: string
  errors?: Record<string, string[]>
}

interface ApiRequestOptions {
  allowUnauthorized?: boolean
}

const CSRF_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null
  }

  const cookie = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${name}=`))

  if (!cookie) {
    return null
  }

  return decodeURIComponent(cookie.split('=').slice(1).join('='))
}

export async function ensureCsrfCookie() {
  await fetch(`${API_BASE_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  })
}

function toApiUrl(url: string) {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }

  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

function withDefaultHeaders(init: RequestInit, needsCsrf: boolean) {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  headers.set('X-Requested-With', 'XMLHttpRequest')

  const xsrfToken = getCookie('XSRF-TOKEN')

  if (needsCsrf && xsrfToken) {
    headers.set('X-XSRF-TOKEN', xsrfToken)
  }

  if (
    init.body &&
    !(init.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json')
  }

  return headers
}

async function parseJsonResponse<T>(response: Response) {
  const bodyText = await response.text()

  if (!bodyText) {
    return null
  }

  try {
    return JSON.parse(bodyText) as T
  } catch {
    throw new Error('Ugyldig API-respons')
  }
}

function getErrorMessage(response: Response, body: ApiErrorResponse | null) {
  const firstError = body?.errors
    ? Object.values(body.errors)[0]?.[0]
    : undefined
  const statusText = response.statusText || 'Ukjent API-feil'

  return firstError ?? body?.message ?? statusText
}

export async function apiFetch(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const method = (init.method ?? 'GET').toUpperCase()
  const needsCsrf = CSRF_METHODS.has(method)

  if (needsCsrf) {
    await ensureCsrfCookie()
  }

  return fetch(toApiUrl(url), {
    ...init,
    credentials: 'include',
    headers: withDefaultHeaders(init, needsCsrf),
  })
}

export async function apiRequest<T>(
  url: string,
  init: RequestInit = {},
  options: ApiRequestOptions = {},
) {
  const response = await apiFetch(url, init)

  if (response.status === 401 && options.allowUnauthorized) {
    return null
  }

  const body = await parseJsonResponse<ApiErrorResponse>(response)

  if (!response.ok) {
    throw new Error(getErrorMessage(response, body))
  }

  return body as T | null
}

export async function apiGet(
  url: string,
  options?: RequestInit,
): Promise<Response> {
  return apiFetch(url, { ...options, method: 'GET' })
}

export async function apiPost(
  url: string,
  body?: unknown,
  options?: RequestInit,
): Promise<Response> {
  return apiFetch(url, {
    ...options,
    method: 'POST',
    body: body instanceof FormData ? body : JSON.stringify(body),
  })
}

export async function apiPut(
  url: string,
  body?: unknown,
  options?: RequestInit,
): Promise<Response> {
  return apiFetch(url, {
    ...options,
    method: 'PUT',
    body: body instanceof FormData ? body : JSON.stringify(body),
  })
}

export async function apiPatch(
  url: string,
  body?: unknown,
  options?: RequestInit,
): Promise<Response> {
  return apiFetch(url, {
    ...options,
    method: 'PATCH',
    body: body instanceof FormData ? body : JSON.stringify(body),
  })
}

export async function apiDelete(
  url: string,
  options?: RequestInit,
): Promise<Response> {
  return apiFetch(url, { ...options, method: 'DELETE' })
}
