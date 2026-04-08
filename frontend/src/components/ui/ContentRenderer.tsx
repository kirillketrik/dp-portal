interface Props {
  html: string
}

export function ContentRenderer({ html }: Props) {
  return (
    <div
      className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-a:text-blue-600 prose-img:rounded-lg"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
