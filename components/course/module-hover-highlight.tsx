/**
 * Passar o mouse em um módulo, na lista ou na barra lateral, destaca o anel dele.
 * É CSS porque a lista e a barra são renderizadas em árvores diferentes (página e layout).
 */
export function ModuleHoverHighlight({ moduleIds }: { moduleIds: string[] }) {
  const rules = moduleIds.map(
    (id) =>
      `[data-trail-color]:has([data-module="${id}"]:hover) [data-ring]:not([data-ring="${id}"]){opacity:.25}`
  )
  return <style>{`@media (hover:hover){${rules.join("")}}`}</style>
}
