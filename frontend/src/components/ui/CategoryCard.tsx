import Link from 'next/link'
import type { Category } from '@/lib/types'

interface Props {
  category: Category
}

export function CategoryCard({ category }: Props) {
  return (
    <Link
      href={`/${category.uuid}`}
      className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-400 hover:shadow-lg transition-all duration-200 relative overflow-hidden"
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl transition-all duration-200 group-hover:w-1.5"
        style={{ background: 'var(--mvd-blue)' }}
      />

      <div className="pl-2">
        {category.icon && (
          <div className="text-2xl mb-2.5">{category.icon}</div>
        )}
        <h2 className="font-semibold text-gray-800 group-hover:text-blue-900 transition-colors leading-snug mb-1">
          {category.name}
        </h2>
        {!category.is_leaf && category.children.length > 0 && (
          <p className="text-xs text-gray-400 mt-1.5">
            {category.children.length}{' '}
            {category.children.length === 1 ? 'подраздел' :
             category.children.length < 5 ? 'подраздела' : 'подразделов'}
          </p>
        )}
        <div
          className="mt-3 text-xs font-medium flex items-center gap-1 transition-colors"
          style={{ color: 'var(--mvd-blue)' }}
        >
          Открыть
          <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
