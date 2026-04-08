import Link from 'next/link'
import type { Category } from '@/lib/types'
import { DropdownMenu } from './DropdownMenu'
import { MobileMenu } from './MobileMenu'

interface Props {
  categories: Category[]
}

export function Navbar({ categories }: Props) {
  return (
    <header className="sticky top-0 z-40 shadow-lg">
      {/* Top bar — МВД branding */}
      <div style={{ background: 'var(--mvd-blue-dark)' }} className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3">
          {/* Shield icon */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z" strokeLinejoin="round"/>
              <path d="M8.5 12l2.5 2.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">Лицей МВД Республики Беларусь</div>
            <div className="text-blue-200 text-xs">Допризывная подготовка</div>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <div style={{ background: 'var(--mvd-blue)' }} className="relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center h-12 gap-1">
            {/* Desktop nav — hidden on mobile */}
            <div className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className="text-white/90 hover:text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Главная
              </Link>
              {categories.map((cat) =>
                cat.is_leaf ? (
                  <Link
                    key={cat.id}
                    href={`/${cat.uuid}`}
                    className="text-white/90 hover:text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    {cat.icon && <span className="mr-1">{cat.icon}</span>}
                    {cat.name}
                  </Link>
                ) : (
                  <DropdownMenu key={cat.id} category={cat} />
                )
              )}
              <Link
                href="/news"
                className="text-white/90 hover:text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Новости
              </Link>
            </div>
            {/* Mobile hamburger menu */}
            <MobileMenu categories={categories} />
          </div>
        </div>
      </div>

      {/* Accent line */}
      <div style={{ background: 'var(--mvd-red)', height: '3px' }} />
    </header>
  )
}
