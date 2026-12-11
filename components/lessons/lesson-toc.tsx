import type { LessonHeading } from "@/lib/lessons/content"
import { cn } from "@/lib/utils"

export function LessonToc({ headings }: { headings: LessonHeading[] }) {
  if (headings.length === 0) return null

  return (
    <nav aria-labelledby="lesson-toc-title" className="grid gap-4">
      <h2
        id="lesson-toc-title"
        className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
      >
        Conteúdo da aula
      </h2>
      <ul className="grid border-l">
        {headings.map((heading, index) => (
          <li key={`${heading.id}-${index}`}>
            <a
              href={`#${heading.id}`}
              className={cn(
                "-ml-px block border-l border-transparent py-1.5 text-sm text-muted-foreground hover:border-(--progress) hover:text-foreground",
                heading.level === 2 ? "pl-4" : "pl-7"
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
