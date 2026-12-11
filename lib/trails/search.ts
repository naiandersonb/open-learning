type Searchable = { title: string; description: string | null }

function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

export function filterTrails<T extends Searchable>(
  trails: T[],
  query: string
): T[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return trails

  return trails.filter((trail) => {
    const haystack = normalize(`${trail.title} ${trail.description ?? ""}`)
    return terms.every((term) => haystack.includes(term))
  })
}
