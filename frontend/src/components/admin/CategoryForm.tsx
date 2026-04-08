'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import type { Category } from '@/lib/types'
import { createCategory, updateCategory } from '@/lib/api/categories'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'

const schema = z.object({
  name: z.string().min(1, 'Введите название'),
  icon: z.string().optional(),
  parentId: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface Props {
  categories: Category[]
  editing?: Category | null
  defaultParent?: Category | null
  onSaved: () => void
  onCancel: () => void
}

function flattenCategories(cats: Category[], skipId?: number, depth = 0): { cat: Category; depth: number }[] {
  const result: { cat: Category; depth: number }[] = []
  for (const cat of cats) {
    if (cat.id === skipId) continue
    result.push({ cat, depth })
    result.push(...flattenCategories(cat.children, skipId, depth + 1))
  }
  return result
}

export function CategoryForm({ categories, editing, defaultParent, onSaved, onCancel }: Props) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: editing?.name ?? '',
      icon: editing?.icon ?? '',
      parentId: String(editing?.parent ?? defaultParent?.id ?? ''),
    },
  })

  useEffect(() => {
    reset({
      name: editing?.name ?? '',
      icon: editing?.icon ?? '',
      parentId: String(editing?.parent ?? defaultParent?.id ?? ''),
    })
  }, [editing, defaultParent, reset])

  async function onSubmit(data: FormValues) {
    try {
      const payload = {
        name: data.name,
        parent: data.parentId ? Number(data.parentId) : null,
        icon: data.icon ?? '',
      }
      if (editing) {
        await updateCategory(editing.id, payload)
      } else {
        await createCategory(payload)
      }
      toast.success(editing ? 'Раздел обновлён' : 'Раздел создан')
      onSaved()
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: Record<string, string[]> } }
      const detail = Object.values(axiosErr?.response?.data ?? {}).flat().join('; ')
      toast.error(detail || 'Ошибка сохранения')
    }
  }

  const flat = flattenCategories(categories, editing?.id)

  return (
    <Dialog open onOpenChange={() => onCancel()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{editing ? 'Редактировать раздел' : 'Новый раздел'}</DialogTitle>
          <DialogDescription className="text-xs">
            {editing ? 'Изменение существующего раздела' : 'Создание нового раздела каталога'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="cat-name">Название *</Label>
            <Input
              id="cat-name"
              placeholder="Например: Тактическая подготовка"
              autoFocus
              {...register('name')}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cat-icon">Иконка (эмодзи)</Label>
            <Input
              id="cat-icon"
              placeholder="📚"
              className="w-28"
              {...register('icon')}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cat-parent">Родительский раздел</Label>
            <select
              id="cat-parent"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              {...register('parentId')}
            >
              <option value="">— Корневой раздел —</option>
              {flat.map(({ cat, depth }) => (
                <option key={cat.id} value={cat.id}>
                  {'  '.repeat(depth)}{cat.name}
                </option>
              ))}
            </select>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Отмена
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Сохранить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
