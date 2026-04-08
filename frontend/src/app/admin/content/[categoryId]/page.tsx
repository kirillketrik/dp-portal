'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { getContent, saveContent } from '@/lib/api/content'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, CheckCircle2, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const TipTapEditor = dynamic(
  () => import('@/components/editor/TipTapEditor').then(m => m.TipTapEditor),
  { ssr: false, loading: () => <div className="h-64 bg-muted rounded-lg animate-pulse" /> },
)

export default function ContentEditorPage({ params }: { params: Promise<{ categoryId: string }> }) {
  const { categoryId } = use(params)
  const catId = Number(categoryId)
  const router = useRouter()
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getContent(catId)
      .then(p => setBody(p.body))
      .catch(() => setBody(''))
      .finally(() => setLoading(false))
  }, [catId])

  async function handleSave() {
    setSaving(true)
    try {
      await saveContent(catId, body)
      toast.success('Контент сохранён')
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
          <div>
            <h1 className="text-xl font-bold tracking-tight">Редактор контента</h1>
            <p className="text-xs text-muted-foreground">Раздел #{catId}</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={saving || loading} className="gap-2">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Сохранить
        </Button>
      </div>

      {loading ? (
        <div className="h-80 bg-muted rounded-xl animate-pulse" />
      ) : (
        <TipTapEditor content={body} onChange={setBody} />
      )}
    </div>
  )
}
