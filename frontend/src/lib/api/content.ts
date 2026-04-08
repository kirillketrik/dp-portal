import { apiClient } from './client'
import type { ContentPage } from '../types'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8000'

export async function getContent(categoryId: number): Promise<ContentPage> {
  const res = await fetch(`${BACKEND}/api/content/${categoryId}/`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch content')
  return res.json()
}

export async function saveContent(categoryId: number, body: string): Promise<ContentPage> {
  const res = await apiClient.post(`/api/content/${categoryId}/`, { body })
  return res.data
}
