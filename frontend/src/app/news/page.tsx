import Link from 'next/link'
import { getNewsList } from '@/lib/api/news'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import type { NewsArticle } from '@/lib/types'

export default async function NewsListPage() {
  let articles: NewsArticle[] = []
  try {
    articles = await getNewsList()
  } catch {
    // backend unavailable
  }

  return (
    <div>
      <Breadcrumb crumbs={[{ label: 'Новости' }]} />
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Новости</h1>
      {articles.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>Новостей пока нет</p>
        </div>
      ) : (
        <div className="space-y-4">
          {articles.map(a => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}

function NewsCard({ article }: { article: NewsArticle }) {
  const date = new Date(article.published_at).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <Link
      href={`/news/${article.uuid}`}
      className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-400 hover:shadow-lg transition-all duration-200 relative overflow-hidden"
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl transition-all duration-200 group-hover:w-1.5"
        style={{ background: 'var(--mvd-red)' }}
      />
      <div className="pl-2">
        <p className="text-xs text-gray-400 mb-1">{date}</p>
        <h2 className="font-semibold text-gray-800 group-hover:text-blue-900 transition-colors leading-snug">
          {article.title}
        </h2>
        <div
          className="mt-3 text-xs font-medium flex items-center gap-1 transition-colors"
          style={{ color: 'var(--mvd-blue)' }}
        >
          Читать
          <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
