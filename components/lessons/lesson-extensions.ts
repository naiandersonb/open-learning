import Heading from "@tiptap/extension-heading"
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight"
import Placeholder from "@tiptap/extension-placeholder"
import Youtube from "@tiptap/extension-youtube"
import { mergeAttributes, ReactNodeViewRenderer } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { slugify } from "@/lib/lessons/content"
import { isHttpUrl } from "@/lib/lessons/urls"

import { CodeBlockView } from "./code-block-view"
import { lowlight } from "./lowlight"

const AnchoredHeading = Heading.extend({
  renderHTML({ node, HTMLAttributes }) {
    const level = node.attrs.level as number
    return [
      `h${level}`,
      mergeAttributes(HTMLAttributes, { id: slugify(node.textContent) }),
      0,
    ]
  },
}).configure({ levels: [2, 3] })

const CodeBlock = CodeBlockLowlight.extend({
  addNodeView() {
    return ReactNodeViewRenderer(CodeBlockView)
  },
}).configure({ lowlight, defaultLanguage: null })

export function lessonExtensions({ editable }: { editable: boolean }) {
  return [
    StarterKit.configure({
      heading: false,
      codeBlock: false,
      link: {
        openOnClick: !editable,
        autolink: true,
        defaultProtocol: "https",
        protocols: ["http", "https"],
        isAllowedUri: (url) => isHttpUrl(url),
        HTMLAttributes: {
          rel: "noopener noreferrer nofollow",
          target: "_blank",
        },
      },
    }),
    AnchoredHeading,
    CodeBlock,
    Youtube.configure({ nocookie: true, width: 640, height: 360 }),
    ...(editable
      ? [
          Placeholder.configure({
            placeholder: "Escreva a aula, cole um link ou adicione um vídeo…",
          }),
        ]
      : []),
  ]
}
