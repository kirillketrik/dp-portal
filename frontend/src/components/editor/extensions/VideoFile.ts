import { Node, mergeAttributes } from '@tiptap/core'

export interface VideoFileOptions {
  HTMLAttributes: Record<string, unknown>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    videoFile: {
      setVideoFile: (options: { src: string; filename: string }) => ReturnType
    }
  }
}

export const VideoFile = Node.create<VideoFileOptions>({
  name: 'videoFile',
  group: 'block',
  atom: true,

  addOptions() {
    return { HTMLAttributes: {} }
  },

  addAttributes() {
    return {
      src: { default: null },
      filename: { default: null },
    }
  },

  parseHTML() {
    return [{ tag: 'video[data-filename]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'video',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        controls: true,
        'data-filename': HTMLAttributes.filename,
        class: 'w-full rounded-lg my-4',
      }),
    ]
  },

  addCommands() {
    return {
      setVideoFile:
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
