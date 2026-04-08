import { apiClient } from './client'
import type { Category } from '../types'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8000'

export async function getCategoryTree(): Promise<Category[]> {
  const res = await fetch(`${BACKEND}/api/categories/tree/`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch category tree')
  return res.json()
}

export async function getCategoryByUuid(uuid: string): Promise<Category> {
  const res = await fetch(`${BACKEND}/api/categories/by-uuid/${uuid}/`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Category not found')
  return res.json()
}

export async function createCategory(data: Partial<Category>): Promise<Category> {
  const res = await apiClient.post('/api/categories/', data)
  return res.data
}

export async function updateCategory(id: number, data: Partial<Category>): Promise<Category> {
  const res = await apiClient.patch(`/api/categories/${id}/`, data)
  return res.data
}

export async function deleteCategory(id: number): Promise<void> {
  await apiClient.delete(`/api/categories/${id}/`)
}

export async function reorderCategories(items: { id: number; order: number }[]): Promise<void> {
  await apiClient.post('/api/categories/reorder/', items)
}
