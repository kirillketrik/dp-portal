import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getNewsByUuid } from '@/lib/api/news'
import { ContentRenderer } from '@/components/ui/ContentRenderer'
import { Breadcrumb } from '@/components/ui/Breadcrumb'

interface Props { params: Promise<{ uuid: string }> }

export default async function NewsArticlePage({ params }: Props) {
  const { uuid } = await params

  let article
  try {
    article = await getNewsByUuid(uuid)
  } catch {
    notFound()
  }

  const date = new Date(article.published_at).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <div>
      <Breadcrumb crumbs={[{ label: 'Новости', href: '/news' }, { label: article.title }]} />
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-8 shadow-sm">
        <div className="mb-6 pb-5 border-b border-gray-100">
          <p className="text-xs text-gray-400 mb-2">{date}</p>
          <h1 className="text-2xl font-bold text-gray-800">{article.title}</h1>
        </div>
        {article.body ? (
          <ContentRenderer html={article.body} />
        ) : (
          <p className="text-gray-400 text-center py-8">Содержимое ещё не добавлено</p>
        )}
        <div className="mt-8 pt-5 border-t border-gray-100">
          <Link href="/news" className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
            ← Все новости
          </Link>
        </div>
      </div>
    </div>
  )
}
