import { apiClient } from './client'
import type { NewsArticle } from '../types'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8000'

export async function getNewsList(): Promise<NewsArticle[]> {
  const res = await fetch(`${BACKEND}/api/news/`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch news')
  return res.json()
}

export async function getNewsByUuid(uuid: string): Promise<NewsArticle> {
  const res = await fetch(`${BACKEND}/api/news/${uuid}/`, { cache: 'no-store' })
  if (!res.ok) throw new Error('News not found')
  return res.json()
}

export async function adminGetNewsList(): Promise<NewsArticle[]> {
  const res = await apiClient.get('/api/news/admin/')
  return res.data
}

export async function adminGetNews(id: number): Promise<NewsArticle> {
  const res = await apiClient.get(`/api/news/admin/${id}/`)
  return res.data
}

export async function adminCreateNews(data: { title: string; body: string; is_published: boolean }): Promise<NewsArticle> {
  const res = await apiClient.post('/api/news/admin/', data)
  return res.data
}

export async function adminUpdateNews(id: number, data: { title: string; body: string; is_published: boolean }): Promise<NewsArticle> {
  const res = await apiClient.patch(`/api/news/admin/${id}/`, data)
  return res.data
}

export async function adminDeleteNews(id: number): Promise<void> {
  await apiClient.delete(`/api/news/admin/${id}/`)
}
