'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import {
  DndContext,
  closestCenter,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Pencil, Trash2, Plus, FileEdit } from 'lucide-react'
import type { Category } from '@/lib/types'
import { deleteCategory, reorderCategories } from '@/lib/api/categories'
import { CategoryForm } from './CategoryForm'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface TreeProps { categories: Category[]; onRefresh: () => void }

type ItemCallbacks = {
  onEdit: (c: Category) => void
  onDelete: (id: number) => void
  onAddChild: (c: Category) => void
  allCategories: Category[]
  onRefresh: () => void
}

function SortableItem({ category, depth, ...cbs }: { category: Category; depth: number } & ItemCallbacks) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: category.id })

  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}>
      <div
        className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-muted/60 group transition-colors"
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
      >
        {/* Drag handle */}
        <button
          className="cursor-grab text-muted-foreground/40 hover:text-muted-foreground shrink-0 touch-none"
          {...listeners}
          {...attributes}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        {/* Icon + name */}
        <div className="flex-1 flex items-center gap-2 min-w-0">
          {category.icon && <span className="text-base leading-none">{category.icon}</span>}
          <span className="text-sm font-medium truncate">{category.name}</span>
          <code className="text-xs text-muted-foreground font-mono hidden sm:inline">{String(category.uuid).slice(0, 8)}…</code>
          {category.is_leaf && (
            <Badge variant="secondary" className="text-[10px] px-1.5 h-4 hidden sm:inline-flex">контент</Badge>
          )}
        </div>

        {/* Actions (visible on hover) */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {category.is_leaf && (
            <Link
              href={`/admin/content/${category.id}`}
              className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'h-7 px-2 text-xs' })}
            >
              <FileEdit className="w-3.5 h-3.5 mr-1" />
              Контент
            </Link>
          )}
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => cbs.onAddChild(category)}>
            <Plus className="w-3.5 h-3.5" />
          </Button>
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => cbs.onEdit(category)}>
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-destructive hover:text-destructive" onClick={() => cbs.onDelete(category.id)}>
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {category.children.length > 0 && (
        <SortableLevel categories={category.children} depth={depth + 1} {...cbs} />
      )}
    </div>
  )
}

function SortableLevel({ categories, depth, ...cbs }: { categories: Category[]; depth: number } & ItemCallbacks) {
  const [items, setItems] = useState(categories)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => { setItems(categories) }, [categories])

  const handleDragEnd = useCallback(async (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const updated = arrayMove(
      items,
      items.findIndex(c => c.id === active.id),
      items.findIndex(c => c.id === over.id),
    )
    setItems(updated)
    await reorderCategories(updated.map((c, i) => ({ id: c.id, order: i })))
  }, [items])

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map(c => c.id)} strategy={verticalListSortingStrategy}>
        {items.map(cat => (
          <SortableItem key={cat.id} category={cat} depth={depth} {...cbs} />
        ))}
      </SortableContext>
    </DndContext>
  )
}

export function CategoryTree({ categories, onRefresh }: TreeProps) {
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [defaultParent, setDefaultParent] = useState<Category | null>(null)

  function handleEdit(cat: Category) { setEditing(cat); setDefaultParent(null); setShowForm(true) }
  async function handleDelete(id: number) {
    if (!confirm('Удалить раздел и все его подразделы?')) return
    await deleteCategory(id)
    onRefresh()
  }
  function handleAddChild(parent: Category) { setEditing(null); setDefaultParent(parent); setShowForm(true) }
  function handleSaved() { setShowForm(false); setEditing(null); setDefaultParent(null); onRefresh() }

  const cbs: ItemCallbacks = {
    onEdit: handleEdit,
    onDelete: handleDelete,
    onAddChild: handleAddChild,
    allCategories: categories,
    onRefresh,
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Структура каталога · {categories.length} {categories.length === 1 ? 'раздел' : 'разделов'} в корне
        </p>
        <Button size="sm" onClick={() => { setEditing(null); setDefaultParent(null); setShowForm(true) }}>
          <Plus className="w-4 h-4 mr-1.5" />
          Новый раздел
        </Button>
      </div>

      {categories.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground gap-3">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <p className="font-medium">Разделов пока нет</p>
            <p className="text-sm mt-1">Нажмите «Новый раздел», чтобы начать</p>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden divide-y divide-border/50">
          <SortableLevel categories={categories} depth={0} {...cbs} />
        </Card>
      )}

      {showForm && (
        <CategoryForm
          categories={categories}
          editing={editing}
          defaultParent={defaultParent}
          onSaved={handleSaved}
          onCancel={() => { setShowForm(false); setEditing(null) }}
        />
      )}
    </div>
  )
}
