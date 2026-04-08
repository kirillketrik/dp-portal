import { apiClient } from './client'
import type { MediaFile } from '../types'

export async function uploadMedia(file: File): Promise<MediaFile> {
  const formData = new FormData()
  formData.append('file', file)
  const res = await apiClient.post('/api/media/upload/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}
