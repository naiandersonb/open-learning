"use client"

import { type Editor, useEditorState } from "@tiptap/react"
import {
  BoldIcon,
  CodeIcon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  Redo2Icon,
  SquareCodeIcon,
  Undo2Icon,
  UnlinkIcon,
  SquarePlayIcon,
} from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { isHttpUrl, isYoutubeUrl } from "@/lib/lessons/urls"

import { UrlDialog } from "./url-dialog"

type ToolbarButtonProps = {
  label: string
  icon: React.ComponentType
  onClick: () => void
  active?: boolean
  disabled?: boolean
}

function ToolbarButton({
  label,
  icon: Icon,
  onClick,
  active,
  disabled,
}: ToolbarButtonProps) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="icon-sm"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon />
    </Button>
  )
}

function Divider() {
  return <span aria-hidden className="mx-1 h-6 w-px bg-border" />
}

export function EditorToolbar({ editor }: { editor: Editor }) {
  const [dialog, setDialog] = useState<"link" | "youtube" | null>(null)
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current.isActive("bold"),
      italic: current.isActive("italic"),
      code: current.isActive("code"),
      h2: current.isActive("heading", { level: 2 }),
      h3: current.isActive("heading", { level: 3 }),
      bulletList: current.isActive("bulletList"),
      orderedList: current.isActive("orderedList"),
      blockquote: current.isActive("blockquote"),
      codeBlock: current.isActive("codeBlock"),
      link: current.isActive("link"),
      canUndo: current.can().undo(),
      canRedo: current.can().redo(),
    }),
  })
  const chain = () => editor.chain().focus()
  const closeDialog = (open: boolean) => !open && setDialog(null)

  return (
    <div
      role="toolbar"
      aria-label="Formatação"
      className="sticky top-course-bar z-20 flex flex-wrap items-center gap-0.5 border-b bg-accent px-2 py-1.5"
    >
      <ToolbarButton
        label="Negrito"
        icon={BoldIcon}
        active={state.bold}
        onClick={() => chain().toggleBold().run()}
      />
      <ToolbarButton
        label="Itálico"
        icon={ItalicIcon}
        active={state.italic}
        onClick={() => chain().toggleItalic().run()}
      />
      <ToolbarButton
        label="Código em linha"
        icon={CodeIcon}
        active={state.code}
        onClick={() => chain().toggleCode().run()}
      />
      <Divider />
      <ToolbarButton
        label="Título"
        icon={Heading2Icon}
        active={state.h2}
        onClick={() => chain().toggleHeading({ level: 2 }).run()}
      />
      <ToolbarButton
        label="Subtítulo"
        icon={Heading3Icon}
        active={state.h3}
        onClick={() => chain().toggleHeading({ level: 3 }).run()}
      />
      <ToolbarButton
        label="Lista"
        icon={ListIcon}
        active={state.bulletList}
        onClick={() => chain().toggleBulletList().run()}
      />
      <ToolbarButton
        label="Lista numerada"
        icon={ListOrderedIcon}
        active={state.orderedList}
        onClick={() => chain().toggleOrderedList().run()}
      />
      <ToolbarButton
        label="Citação"
        icon={QuoteIcon}
        active={state.blockquote}
        onClick={() => chain().toggleBlockquote().run()}
      />
      <Divider />
      <ToolbarButton
        label="Exemplo de código"
        icon={SquareCodeIcon}
        active={state.codeBlock}
        onClick={() => chain().toggleCodeBlock().run()}
      />
      {state.link ? (
        <ToolbarButton
          label="Remover link"
          icon={UnlinkIcon}
          active
          onClick={() => chain().extendMarkRange("link").unsetLink().run()}
        />
      ) : (
        <ToolbarButton
          label="Inserir link"
          icon={LinkIcon}
          onClick={() => setDialog("link")}
        />
      )}
      <ToolbarButton
        label="Inserir vídeo do YouTube"
        icon={SquarePlayIcon}
        onClick={() => setDialog("youtube")}
      />
      <Divider />
      <ToolbarButton
        label="Desfazer"
        icon={Undo2Icon}
        disabled={!state.canUndo}
        onClick={() => chain().undo().run()}
      />
      <ToolbarButton
        label="Refazer"
        icon={Redo2Icon}
        disabled={!state.canRedo}
        onClick={() => chain().redo().run()}
      />

      <UrlDialog
        open={dialog === "link"}
        onOpenChange={closeDialog}
        heading="Inserir link"
        urlLabel="Endereço"
        placeholder="https://developer.mozilla.org"
        invalidMessage="Use um endereço completo começando com http:// ou https://."
        isValid={isHttpUrl}
        askLabel={editor.state.selection.empty}
        onSubmit={({ url, label }) => {
          if (editor.state.selection.empty) {
            chain()
              .insertContent({
                type: "text",
                text: label || url,
                marks: [{ type: "link", attrs: { href: url } }],
              })
              .run()
          } else {
            chain().extendMarkRange("link").setLink({ href: url }).run()
          }
        }}
      />
      <UrlDialog
        open={dialog === "youtube"}
        onOpenChange={closeDialog}
        heading="Inserir vídeo do YouTube"
        urlLabel="Link do vídeo"
        placeholder="https://www.youtube.com/watch?v=…"
        invalidMessage="Cole o link de um vídeo do YouTube (youtube.com/watch?v=… ou youtu.be/…)."
        isValid={isYoutubeUrl}
        onSubmit={({ url }) => chain().setYoutubeVideo({ src: url }).run()}
      />
    </div>
  )
}
