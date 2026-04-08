import { Node, mergeAttributes } from '@tiptap/core'

export interface FileUploadOptions {
  HTMLAttributes: Record<string, unknown>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    fileUpload: {
      setFileUpload: (options: { src: string; filename: string; filetype: string }) => ReturnType
    }
  }
}

export const FileUpload = Node.create<FileUploadOptions>({
  name: 'fileUpload',
  group: 'block',
  atom: true,

  addOptions() {
    return { HTMLAttributes: {} }
  },

  addAttributes() {
    return {
      src: { default: null },
      filename: { default: null },
      filetype: { default: null },
    }
  },

  parseHTML() {
    return [{ tag: 'a[data-filetype]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'a',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        class: 'file-attachment',
        href: HTMLAttributes.src,
        'data-filetype': HTMLAttributes.filetype,
        download: HTMLAttributes.filename,
      }),
      `📎 ${HTMLAttributes.filename}`,
    ]
  },

  addCommands() {
    return {
      setFileUpload:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },
})
