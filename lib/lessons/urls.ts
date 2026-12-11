const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
  "youtube-nocookie.com",
])

const VIDEO_ID_PATTERN = /^[\w-]{11}$/

function parseUrl(value: string): URL | null {
  try {
    return new URL(value.trim())
  } catch {
    return null
  }
}

export function isHttpUrl(value: string): boolean {
  const url = parseUrl(value)
  return url !== null && (url.protocol === "https:" || url.protocol === "http:")
}

export function parseYoutubeVideoId(value: string): string | null {
  const url = parseUrl(value)
  if (!url || url.protocol !== "https:" || !YOUTUBE_HOSTS.has(url.hostname)) {
    return null
  }

  const candidate =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : url.pathname === "/watch"
        ? url.searchParams.get("v")
        : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]

  return candidate && VIDEO_ID_PATTERN.test(candidate) ? candidate : null
}

export function isYoutubeUrl(value: string): boolean {
  return parseYoutubeVideoId(value) !== null
}
