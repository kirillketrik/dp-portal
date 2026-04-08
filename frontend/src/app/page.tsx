import Link from 'next/link'
import { getCategoryTree } from '@/lib/api/categories'
import { getNewsList } from '@/lib/api/news'
import { SubcategoryGrid } from '@/components/ui/SubcategoryGrid'
import type { Category, NewsArticle } from '@/lib/types'

export default async function HomePage() {
  let categories: Category[] = []
  let news: NewsArticle[] = []

  await Promise.allSettled([
    getCategoryTree().then(d => { categories = d }),
    getNewsList().then(d => { news = d.slice(0, 5) }),
  ])

  return (
    <div>
      {/* Hero banner */}
      <div
        className="rounded-xl mb-8 px-4 sm:px-8 py-7 sm:py-10 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--mvd-blue-dark) 0%, var(--mvd-blue) 60%, var(--mvd-blue-light) 100%)' }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-white" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z" strokeLinejoin="round"/>
                <path d="M8.5 12l2.5 2.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="text-xs text-blue-200 uppercase tracking-wider">Лицей МВД Республики Беларусь</div>
              <div className="text-xl font-bold">Допризывная подготовка</div>
            </div>
          </div>
          <p className="text-blue-100 text-sm max-w-xl">
            Учебно-методические материалы, видеоуроки, нормативные документы и справочные материалы по курсу допризывной подготовки.
          </p>
        </div>
        <div className="absolute right-6 top-4 opacity-10">
          <svg viewBox="0 0 100 120" className="w-32 h-32 text-white fill-current">
            <path d="M50 5L5 25v30c0 30 20 57 45 65 25-8 45-35 45-65V25L50 5z"/>
          </svg>
        </div>
      </div>

      {/* Categories */}
      {categories.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 mx-auto mb-3 text-gray-300" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" strokeLinejoin="round"/>
          </svg>
          <p>Разделы ещё не добавлены</p>
        </div>
      ) : (
        <SubcategoryGrid categories={categories} title="Учебные разделы" />
      )}

      {/* News */}
      {news.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Новости</h2>
            <Link href="/news" className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
              Все новости →
            </Link>
          </div>
          <div className="space-y-3">
            {news.map(article => {
              const date = new Date(article.published_at).toLocaleDateString('ru-RU', {
                day: 'numeric', month: 'long', year: 'numeric',
              })
              return (
                <Link
                  key={article.id}
                  href={`/news/${article.uuid}`}
                  className="group flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-400 hover:shadow-md transition-all duration-200 relative overflow-hidden"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl"
                    style={{ background: 'var(--mvd-red)' }}
                  />
                  <div className="pl-2 flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-0.5">{date}</p>
                    <p className="text-sm font-medium text-gray-800 group-hover:text-blue-900 transition-colors truncate">
                      {article.title}
                    </p>
                  </div>
                  <svg className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
