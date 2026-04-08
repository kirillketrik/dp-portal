import { notFound } from "next/navigation";
import { getCategoryByUuid } from "@/lib/api/categories";
import { getContent } from "@/lib/api/content";
import { SubcategoryGrid } from "@/components/ui/SubcategoryGrid";
import { ContentRenderer } from "@/components/ui/ContentRenderer";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { Category } from "@/lib/types";

interface Props {
  params: Promise<{ uuid: string }>
}

export default async function CategoryPage({ params }: Props) {
  const { uuid } = await params

  let category: Category
  try {
    category = await getCategoryByUuid(uuid)
  } catch {
    notFound()
  }

  const crumbs = [
    ...(category.ancestors ?? []).map(a => ({ label: a.name, href: `/${a.uuid}` })),
    { label: category.name },
  ]

  if (!category.is_leaf) {
    return (
      <div>
        <Breadcrumb crumbs={crumbs} />
        <SubcategoryGrid categories={category.children} title={category.name} />
      </div>
    )
  }

  let body = ''
  try {
    const page = await getContent(category.id)
    body = page.body
  } catch {
    // no content yet
  }

  return (
    <div>
      <Breadcrumb crumbs={crumbs} />
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-6 pb-5 border-b border-gray-100">
          <div
            className="w-1 h-8 rounded-full shrink-0"
            style={{ background: 'var(--mvd-blue)' }}
          />
          <h1 className="text-2xl font-bold text-gray-800">{category.name}</h1>
        </div>
        {body ? (
          <ContentRenderer html={body} />
        ) : (
          <div className="text-center py-12 text-gray-400">
            <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 mx-auto mb-3 text-gray-200" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinejoin="round"/>
            </svg>
            <p>Содержимое раздела ещё не добавлено</p>
          </div>
        )}
      </div>
    </div>
  )
}
