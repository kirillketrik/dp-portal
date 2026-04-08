'use client'

import { useState } from 'react'
import type { Editor } from '@tiptap/react'
import { MediaUploadButton } from './MediaUploadButton'

interface Props {
  editor: Editor
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  title?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`px-2 py-1 rounded text-sm transition-colors ${
        active ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-200'
      } disabled:opacity-30`}
    >
      {children}
    </button>
  )
}

export function EditorToolbar({ editor }: Props) {
  const [youtubeInput, setYoutubeInput] = useState('')
  const [rutubeInput, setRutubeInput] = useState('')
  const [showYoutube, setShowYoutube] = useState(false)
  const [showRutube, setShowRutube] = useState(false)
  const [linkInput, setLinkInput] = useState('')
  const [showLink, setShowLink] = useState(false)

  function addYoutube() {
    if (youtubeInput) {
      editor.commands.setYoutubeVideo({ src: youtubeInput })
      setYoutubeInput('')
      setShowYoutube(false)
    }
  }

  function addRutube() {
    if (rutubeInput) {
      editor.commands.setRutubeVideo(rutubeInput)
      setRutubeInput('')
      setShowRutube(false)
    }
  }

  function addLink() {
    if (linkInput) {
      editor.chain().focus().setLink({ href: linkInput }).run()
      setLinkInput('')
      setShowLink(false)
    }
  }

  return (
    <div className="border-b border-gray-200 p-2 flex flex-wrap items-center gap-1 bg-gray-50 rounded-t-lg">
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive('bold')}
        title="Жирный"
      >
        <strong>B</strong>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive('italic')}
        title="Курсив"
      >
        <em>I</em>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive('underline')}
        title="Подчёркнутый"
      >
        <span className="underline">U</span>
      </ToolbarButton>

      <div className="w-px h-5 bg-gray-300 mx-1" />

      {([1, 2, 3] as const).map((level) => (
        <ToolbarButton
          key={level}
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
          active={editor.isActive('heading', { level })}
          title={`Заголовок ${level}`}
        >
          H{level}
        </ToolbarButton>
      ))}

      <div className="w-px h-5 bg-gray-300 mx-1" />

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive('bulletList')}
        title="Маркированный список"
      >
        • —
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        active={editor.isActive('orderedList')}
        title="Нумерованный список"
      >
        1. —
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        active={editor.isActive('blockquote')}
        title="Цитата"
      >
        ❝
      </ToolbarButton>

      <div className="w-px h-5 bg-gray-300 mx-1" />

      {/* Link */}
      <div className="relative">
        <ToolbarButton
          onClick={() => {
            if (editor.isActive('link')) {
              editor.chain().focus().unsetLink().run()
            } else {
              setShowLink((v) => !v)
            }
          }}
          active={editor.isActive('link')}
          title="Ссылка"
        >
          🔗
        </ToolbarButton>
        {showLink && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex gap-2 z-50 min-w-64">
            <input
              type="url"
              placeholder="https://..."
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addLink()}
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none"
              autoFocus
            />
            <button onClick={addLink} className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              OK
            </button>
          </div>
        )}
      </div>

      <div className="w-px h-5 bg-gray-300 mx-1" />

      {/* Image upload */}
      <MediaUploadButton
        editor={editor}
        accept="image/*"
        label="🖼️"
        title="Загрузить изображение"
        onInsert={(ed, url) => {
          ed.chain().focus().setImage({ src: url }).run()
        }}
      />

      {/* File upload */}
      <MediaUploadButton
        editor={editor}
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip"
        label="📎"
        title="Загрузить файл"
        onInsert={(ed, url, filename, filetype) => {
          ed.commands.setFileUpload({ src: url, filename, filetype })
        }}
      />

      {/* Video upload */}
      <MediaUploadButton
        editor={editor}
        accept="video/*"
        label="🎬"
        title="Загрузить видеофайл"
        onInsert={(ed, url, filename) => {
          ed.commands.setVideoFile({ src: url, filename })
        }}
      />

      {/* YouTube embed */}
      <div className="relative">
        <ToolbarButton onClick={() => setShowYoutube((v) => !v)} title="YouTube">
          ▶ YT
        </ToolbarButton>
        {showYoutube && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex gap-2 z-50 min-w-72">
            <input
              type="url"
              placeholder="https://youtube.com/watch?v=..."
              value={youtubeInput}
              onChange={(e) => setYoutubeInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addYoutube()}
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none"
              autoFocus
            />
            <button onClick={addYoutube} className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
              Вставить
            </button>
          </div>
        )}
      </div>

      {/* Rutube embed */}
      <div className="relative">
        <ToolbarButton onClick={() => setShowRutube((v) => !v)} title="Rutube">
          ▶ RT
        </ToolbarButton>
        {showRutube && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex gap-2 z-50 min-w-72">
            <input
              type="url"
              placeholder="https://rutube.ru/video/..."
              value={rutubeInput}
              onChange={(e) => setRutubeInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addRutube()}
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none"
              autoFocus
            />
            <button onClick={addRutube} className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700">
              Вставить
            </button>
          </div>
        )}
      </div>

      <div className="w-px h-5 bg-gray-300 mx-1" />

      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
        active={editor.isActive({ textAlign: 'left' })}
        title="По левому краю"
      >
        ≡←
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
        active={editor.isActive({ textAlign: 'center' })}
        title="По центру"
      >
        ≡≡
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
        active={editor.isActive({ textAlign: 'right' })}
        title="По правому краю"
      >
        ≡→
      </ToolbarButton>
    </div>
  )
}
