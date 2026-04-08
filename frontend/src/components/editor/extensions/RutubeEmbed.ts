import { Node, mergeAttributes, nodePasteRule } from '@tiptap/core'

export interface RutubeEmbedOptions {
  HTMLAttributes: Record<string, unknown>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    rutubeEmbed: {
      setRutubeVideo: (url: string) => ReturnType
    }
  }
}

function getEmbedUrl(url: string): string | null {
  // https://rutube.ru/video/HASH/ or https://rutube.ru/play/embed/HASH/
  const match = url.match(/rutube\.ru\/(?:video|play\/embed)\/([a-zA-Z0-9]+)/)
  if (match) {
    return `https://rutube.ru/play/embed/${match[1]}/`
  }
  return null
}

export const RutubeEmbed = Node.create<RutubeEmbedOptions>({
  name: 'rutubeEmbed',
  group: 'block',
  atom: true,

  addOptions() {
    return { HTMLAttributes: {} }
  },

  addAttributes() {
    return {
      src: { default: null },
    }
  },

  parseHTML() {
    return [{ tag: 'iframe[data-rutube]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'iframe',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-rutube': true,
        frameborder: '0',
        allowfullscreen: true,
        class: 'w-full aspect-video rounded-lg my-4',
      }),
    ]
  },

  addCommands() {
    return {
      setRutubeVideo:
        (url) =>
        ({ commands }) => {
          const embedUrl = getEmbedUrl(url)
          if (!embedUrl) return false
          return commands.insertContent({
            type: this.name,
            attrs: { src: embedUrl },
          })
        },
    }
  },

  addPasteRules() {
    return [
      nodePasteRule({
        find: /https?:\/\/rutube\.ru\/(?:video|play\/embed)\/([a-zA-Z0-9]+)\/?/g,
        type: this.type,
        getAttributes: (match) => {
          const embedUrl = getEmbedUrl(match[0])
          return embedUrl ? { src: embedUrl } : null
        },
      }),
    ]
  },
})
