'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Category } from '@/lib/types'

interface Props {
  categories: Category[]
}

function MobileItem({ category, depth = 0, onClose }: { category: Category; depth?: number; onClose: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const indent = depth > 0 ? `pl-${4 + depth * 4}` : 'pl-4'

  if (category.is_leaf) {
    return (
      <Link
        href={`/${category.uuid}`}
        className={`flex items-center gap-2 ${indent} pr-4 py-3 text-sm text-white/90 hover:bg-white/10 border-b border-white/10 transition-colors`}
        onClick={onClose}
      >
        {category.icon && <span className="w-5 text-center shrink-0">{category.icon}</span>}
        <span>{category.name}</span>
      </Link>
    )
  }

  return (
    <div>
      <button
        className={`w-full flex items-center justify-between gap-2 ${indent} pr-4 py-3 text-sm text-white/90 hover:bg-white/10 border-b border-white/10 transition-colors`}
        onClick={() => setExpanded(v => !v)}
      >
        <span className="flex items-center gap-2">
          {category.icon && <span className="w-5 text-center shrink-0">{category.icon}</span>}
          <span>{category.name}</span>
        </span>
        <svg
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && (
        <div style={{ background: 'rgba(0,0,0,0.15)' }}>
          {category.children.map(child => (
            <MobileItem key={child.id} category={child} depth={depth + 1} onClose={onClose} />
          ))}
        </div>
      )}
    </div>
  )
}

export function MobileMenu({ categories }: Props) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="md:hidden flex items-center ml-auto">
      <button
        className="flex items-center justify-center w-9 h-9 rounded text-white hover:bg-white/10 transition-colors"
        onClick={() => setOpen(v => !v)}
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open}
      >
        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 top-full z-50 shadow-xl overflow-y-auto max-h-[70vh]"
          style={{ background: 'var(--mvd-blue)' }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 pl-4 pr-4 py-3 text-sm font-medium text-white hover:bg-white/10 border-b border-white/10 transition-colors"
            onClick={close}
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Главная</span>
          </Link>
          {categories.map(cat => (
            <MobileItem key={cat.id} category={cat} onClose={close} />
          ))}
          <Link
            href="/news"
            className="flex items-center gap-2 pl-4 pr-4 py-3 text-sm text-white/90 hover:bg-white/10 border-b border-white/10 transition-colors"
            onClick={close}
          >
            <span>Новости</span>
          </Link>
        </div>
      )}
    </div>
  )
}
