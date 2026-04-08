export interface CategoryAncestor {
  id: number
  name: string
  uuid: string
}

export interface Category {
  id: number
  uuid: string
  name: string
  order: number
  icon: string
  parent: number | null
  is_leaf: boolean
  children: Category[]
  ancestors?: CategoryAncestor[]
}

export interface ContentPage {
  id: number | null
  category: number
  body: string
  updated_at: string | null
}

export interface MediaFile {
  id: number
  url: string
  file_type: 'image' | 'file' | 'video'
  original_name: string
  uploaded_at: string
}

export interface NewsArticle {
  id: number
  uuid: string
  title: string
  body: string
  is_published: boolean
  published_at: string
  updated_at: string
}

export interface AuthUser {
  username: string
  is_staff: boolean
}
