import type { Category } from '@/lib/types'
import { CategoryCard } from './CategoryCard'

interface Props {
  categories: Category[]
  title?: string
}

export function SubcategoryGrid({ categories, title }: Props) {
  return (
    <div>
      {title && (
        <h1 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
          <span
            className="inline-block w-1 h-6 rounded-full mr-1"
            style={{ background: 'var(--mvd-red)' }}
          />
          {title}
        </h1>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  )
}
