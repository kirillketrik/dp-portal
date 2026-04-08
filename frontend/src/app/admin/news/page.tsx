'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { adminGetNewsList, adminDeleteNews } from '@/lib/api/news'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import type { NewsArticle } from '@/lib/types'

export default function AdminNewsPage() {
  const router = useRouter()
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      setArticles(await adminGetNewsList())
    } catch {
      toast.error('Ошибка загрузки')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id: number) {
    if (!confirm('Удалить новость?')) return
    try {
      await adminDeleteNews(id)
      toast.success('Удалено')
      load()
    } catch {
      toast.error('Ошибка удаления')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Новости</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{articles.length} записей</p>
        </div>
        <Button size="sm" onClick={() => router.push('/admin/news/new')}>
          <Plus className="w-4 h-4 mr-1.5" />
          Новая новость
        </Button>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="h-14 rounded-xl bg-muted animate-pulse" />)}
        </div>
      ) : articles.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground gap-3">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <p className="font-medium">Новостей пока нет</p>
            <p className="text-sm mt-1">Нажмите «Новая новость», чтобы начать</p>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden divide-y divide-border/50">
          {articles.map(a => {
            const date = new Date(a.published_at).toLocaleDateString('ru-RU', {
              day: 'numeric', month: 'short', year: 'numeric',
            })
            return (
              <div key={a.id} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 group transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{date}</p>
                </div>
                {!a.is_published && (
                  <Badge variant="outline" className="text-[10px] px-1.5 h-4 shrink-0">черновик</Badge>
                )}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <Button size="sm" variant="ghost" className="h-7 px-2" asChild>
                    <Link href={`/admin/news/${a.id}`}>
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                  <Button
                    size="sm" variant="ghost"
                    className="h-7 px-2 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(a.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )
          })}
        </Card>
      )}
    </div>
  )
}
