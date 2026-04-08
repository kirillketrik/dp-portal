'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Category } from '@/lib/types'

interface Props {
  category: Category
}

export function DropdownMenu({ category }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        className="flex items-center gap-1 text-white/90 hover:text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-white/10 transition-colors"
        onMouseEnter={() => setOpen(true)}
        onClick={() => setOpen((v) => !v)}
      >
        {category.icon && <span>{category.icon}</span>}
        {category.name}
        <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-0 min-w-52 bg-white border border-gray-200 rounded-b-lg rounded-tr-lg shadow-xl z-50 overflow-hidden">
          {category.children.map((child) =>
            child.is_leaf ? (
              <Link
                key={child.id}
                href={`/${child.uuid}`}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm text-gray-700 hover:text-blue-800 border-b border-gray-50 last:border-0"
                onClick={() => setOpen(false)}
              >
                {child.icon && <span className="w-5 text-center">{child.icon}</span>}
                <span>{child.name}</span>
              </Link>
            ) : (
              <NestedDropdown key={child.id} category={child} onClose={() => setOpen(false)} />
            )
          )}
        </div>
      )}
    </div>
  )
}

function NestedDropdown({ category, onClose }: { category: Category; onClose: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={`/${category.uuid}`}
        className="w-full flex items-center justify-between gap-2 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm text-gray-700 hover:text-blue-800 border-b border-gray-50"
        onClick={onClose}
      >
        <span className="flex items-center gap-2">
          {category.icon && <span className="w-5 text-center">{category.icon}</span>}
          {category.name}
        </span>
        <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
      {open && (
        <div className="absolute left-full top-0 min-w-52 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">
          {category.children.map((child) =>
            child.is_leaf ? (
              <Link
                key={child.id}
                href={`/${child.uuid}`}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm text-gray-700 hover:text-blue-800 border-b border-gray-50 last:border-0"
                onClick={onClose}
              >
                {child.icon && <span className="w-5 text-center">{child.icon}</span>}
                <span>{child.name}</span>
              </Link>
            ) : (
              <NestedDropdown key={child.id} category={child} onClose={onClose} />
            )
          )}
        </div>
      )}
    </div>
  )
}
