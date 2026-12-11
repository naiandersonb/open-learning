import Link from "next/link"

export function BrandMark() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight"
    >
      <svg aria-hidden width="28" height="28" viewBox="0 0 28 28">
        <rect
          x="3"
          y="6"
          width="18"
          height="15"
          className="fill-pencil"
          stroke="currentColor"
          strokeWidth="2"
          transform="rotate(-8 12 13)"
        />
        <path
          d="M14 17 L19 12 L24 17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
      Open Learning
    </Link>
  )
}
