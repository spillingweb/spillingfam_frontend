import {
  mutationOptions,
  queryOptions,
  type QueryClient,
} from '@tanstack/react-query'
import { apiRequest } from './api/client'

export interface AuthUser {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  phone: string | null
  location: string | null
  birth_date: string | null
  created_at: string | null
  updated_at: string | null
}

export interface AuthResponse {
  message: string
  user: AuthUser
}

export interface LoginPayload {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export const authKeys = {
  all: ['auth'] as const,
  user: () => [...authKeys.all, 'user'] as const,
}

export async function getCurrentUser() {
  return apiRequest<AuthUser>('/api/user', { method: 'GET' }, { allowUnauthorized: true })
}

export async function login(payload: LoginPayload) {
  return apiRequest<AuthResponse>('/api/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function register(payload: RegisterPayload) {
  return apiRequest<AuthResponse>('/api/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function logout() {
  return apiRequest<{ message: string }>('/api/logout', {
    method: 'POST',
  })
}

export const currentUserQueryOptions = () =>
  queryOptions({
    queryKey: authKeys.user(),
    queryFn: getCurrentUser,
    staleTime: 1000 * 60 * 5,
  })

export async function resolveCurrentUser(queryClient: QueryClient) {
  const userState = queryClient.getQueryState<AuthUser | null>(authKeys.user())
  const cachedUser = queryClient.getQueryData<AuthUser | null>(authKeys.user())

  if (cachedUser !== undefined && !userState?.isInvalidated) {
    return cachedUser
  }

  const user = await getCurrentUser()
  queryClient.setQueryData(authKeys.user(), user)
  return user
}

export const loginMutationOptions = () =>
  mutationOptions({
    mutationFn: login,
  })

export const registerMutationOptions = () =>
  mutationOptions({
    mutationFn: register,
  })

export const logoutMutationOptions = () =>
  mutationOptions({
    mutationFn: logout,
  })
