"use client"

import {
  NodeViewContent,
  NodeViewWrapper,
  type ReactNodeViewProps,
} from "@tiptap/react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

import { lowlight } from "./lowlight"

const COPY_FEEDBACK_MS = 1600

export function CodeBlockView({
  node,
  editor,
  updateAttributes,
}: ReactNodeViewProps) {
  const [copied, setCopied] = useState(false)
  const language = (node.attrs.language as string | null) ?? ""

  async function copyCode() {
    await navigator.clipboard.writeText(node.textContent)
    setCopied(true)
    setTimeout(() => setCopied(false), COPY_FEEDBACK_MS)
  }

  return (
    <NodeViewWrapper className="code-block not-prose">
      <div className="code-block-header" contentEditable={false}>
        {editor.isEditable ? (
          <select
            aria-label="Linguagem do código"
            className="code-block-language"
            value={language}
            onChange={(event) =>
              updateAttributes({ language: event.target.value || null })
            }
          >
            <option value="">Texto simples</option>
            {lowlight
              .listLanguages()
              .sort()
              .map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
          </select>
        ) : (
          <span className="code-block-language">{language || "código"}</span>
        )}
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={copyCode}
          aria-label={copied ? "Código copiado" : "Copiar código"}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </div>
      <pre>
        <NodeViewContent<"code"> as="code" />
      </pre>
    </NodeViewWrapper>
  )
}
