'use client'

import { useState, useEffect, useCallback } from 'react'
import { CategoryTree } from '@/components/admin/CategoryTree'
import { getCategoryTree } from '@/lib/api/categories'
import type { Category } from '@/lib/types'
import { Loader2 } from 'lucide-react'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getCategoryTree()
      setCategories(data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Управление каталогом</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Создавайте и организуйте разделы сайта. Перетащите для изменения порядка.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Загрузка...
        </div>
      ) : (
        <CategoryTree categories={categories} onRefresh={refresh} />
      )}
    </div>
  )
}
