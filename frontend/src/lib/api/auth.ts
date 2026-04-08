import { apiClient } from './client'
import { useAuthStore } from '@/store/authStore'
import type { AuthUser } from '../types'

export async function login(username: string, password: string): Promise<AuthUser> {
  const res = await apiClient.post('/api/auth/login/', { username, password })
  useAuthStore.getState().setToken(res.data.access)
  return { username: res.data.username }
}

export async function logout(): Promise<void> {
  await apiClient.post('/api/auth/logout/')
  useAuthStore.getState().setToken(null)
}

export async function getMe(): Promise<AuthUser> {
  const res = await apiClient.get('/api/auth/me/')
  return res.data
}

export async function changePassword(old_password: string, new_password: string): Promise<void> {
  await apiClient.post('/api/auth/change-password/', { old_password, new_password })
}
