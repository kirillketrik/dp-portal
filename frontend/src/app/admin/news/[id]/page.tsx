'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { adminGetNews, adminCreateNews, adminUpdateNews } from '@/lib/api/news'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const TipTapEditor = dynamic(
  () => import('@/components/editor/TipTapEditor').then(m => m.TipTapEditor),
  { ssr: false, loading: () => <div className="h-64 bg-muted rounded-lg animate-pulse" /> },
)

export default function AdminNewsEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const isNew = id === 'new'
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (isNew) return
    adminGetNews(Number(id))
      .then(a => { setTitle(a.title); setBody(a.body); setIsPublished(a.is_published) })
      .catch(() => toast.error('Ошибка загрузки'))
      .finally(() => setLoading(false))
  }, [id, isNew])

  async function handleSave() {
    if (!title.trim()) { toast.error('Введите заголовок'); return }
    setSaving(true)
    try {
      if (isNew) {
        await adminCreateNews({ title, body, is_published: isPublished })
        toast.success('Новость создана')
      } else {
        await adminUpdateNews(Number(id), { title, body, is_published: isPublished })
        toast.success('Новость сохранена')
      }
      router.push('/admin/news')
    } catch {
      toast.error('Ошибка сохранения')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-1.5">
            <ArrowLeft className="w-4 h-4" />
            Назад
          </Button>
          <h1 className="text-xl font-bold tracking-tight">
            {isNew ? 'Новая новость' : 'Редактировать новость'}
          </h1>
        </div>
        <Button onClick={handleSave} disabled={saving || loading} className="gap-2">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Сохранить
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-9 rounded-lg bg-muted animate-pulse" />
          <div className="h-80 rounded-xl bg-muted animate-pulse" />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="news-title">Заголовок</Label>
            <Input
              id="news-title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Введите заголовок новости"
              autoFocus
            />
          </div>

          <TipTapEditor content={body} onChange={setBody} />

          <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={e => setIsPublished(e.target.checked)}
              className="rounded"
            />
            Опубликовать
          </label>
        </div>
      )}
    </div>
  )
}
