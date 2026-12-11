import { describe, expect, it } from "vitest"

import { isHttpUrl, isYoutubeUrl, parseYoutubeVideoId } from "./urls"

describe("isHttpUrl", () => {
  it.each(["https://nextjs.org/docs", "http://localhost:3000/a?b=1"])(
    "aceita %s",
    (url) => {
      expect(isHttpUrl(url)).toBe(true)
    }
  )

  it.each([
    "javascript:alert(1)",
    "ftp://files.example.com",
    "nextjs.org",
    "",
    "data:text/html,oi",
  ])("recusa %s", (url) => {
    expect(isHttpUrl(url)).toBe(false)
  })
})

describe("parseYoutubeVideoId", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://youtu.be/dQw4w9WgXcQ?t=42", "dQw4w9WgXcQ"],
    ["https://www.youtube.com/embed/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://m.youtube.com/shorts/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
  ])("extrai o id de %s", (url, id) => {
    expect(parseYoutubeVideoId(url)).toBe(id)
  })

  it.each([
    "https://vimeo.com/123456",
    "https://www.youtube.com/watch?v=curto",
    "https://www.youtube.com/channel/UC123",
    "http://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://youtube.com.evil.com/watch?v=dQw4w9WgXcQ",
  ])("recusa %s", (url) => {
    expect(parseYoutubeVideoId(url)).toBeNull()
    expect(isYoutubeUrl(url)).toBe(false)
  })
})
