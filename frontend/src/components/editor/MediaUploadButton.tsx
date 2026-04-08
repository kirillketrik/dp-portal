'use client'

import { useRef } from 'react'
import type { Editor } from '@tiptap/react'
import { uploadMedia } from '@/lib/api/media'

interface Props {
  editor: Editor
  accept: string
  label: string
  title?: string
  onInsert: (editor: Editor, url: string, filename: string, filetype: string) => void
}

export function MediaUploadButton({ editor, accept, label, title, onInsert }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const media = await uploadMedia(file)
      // Use relative URL so the Next.js rewrite proxies it
      const url = `/media/${media.file_type}/${file.name}`
      onInsert(editor, media.url, file.name, media.file_type)
    } catch {
      alert('Ошибка загрузки файла')
    } finally {
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <>
      <button
        type="button"
        title={title ?? label}
        onClick={() => inputRef.current?.click()}
        className="px-2 py-1 rounded text-sm hover:bg-gray-200 transition-colors"
      >
        {label}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
    </>
  )
}
