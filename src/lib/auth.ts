export interface AuthUser {
  id: number
  name: string
  email: string
}

interface ApiErrorResponse {
  message?: string
  errors?: Record<string, string[]>
}

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

function getCookie(name: string): string | null {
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

async function ensureCsrfCookie() {
  await fetch(`${API_BASE_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  })
}

async function requestJson<T>(
  path: string,
  init: RequestInit,
  allowUnauthorized = false,
) {
  const method = (init.method ?? 'GET').toUpperCase()
  const needsCsrf = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)

  if (needsCsrf) {
    await ensureCsrfCookie()
  }

  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  headers.set('X-Requested-With', 'XMLHttpRequest')

  const xsrfToken = getCookie('XSRF-TOKEN')

  if (needsCsrf && xsrfToken) {
    headers.set('X-XSRF-TOKEN', xsrfToken)
  }

  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers,
  })

  if (response.status === 401 && allowUnauthorized) {
    return null
  }

  const bodyText = await response.text()
  const hasBody = bodyText.length > 0
  const parsedBody = hasBody ? (JSON.parse(bodyText) as ApiErrorResponse) : null

  if (!response.ok) {
    const firstError = parsedBody?.errors
      ? Object.values(parsedBody.errors)[0]?.[0]
      : undefined

    throw new Error(firstError ?? parsedBody?.message ?? 'Ukjent API-feil')
  }

  if (!hasBody) {
    return null
  }

  return parsedBody as T
}

export async function getCurrentUser() {
  return requestJson<AuthUser>('/api/user', { method: 'GET' }, true)
}

export async function login(payload: {
  email: string
  password: string
  remember?: boolean
}) {
  return requestJson<{ message: string; user: AuthUser }>('/api/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function register(payload: {
  name: string
  email: string
  password: string
  password_confirmation: string
}) {
  return requestJson<{ message: string; user: AuthUser }>('/api/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function logout() {
  return requestJson<{ message: string }>('/api/logout', {
    method: 'POST',
  })
}
