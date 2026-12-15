import type { Metadata } from "next"
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const primaryFont = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  // weight: ["300", "400", "500", "700"],
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: { default: "Feynly", template: "%s · Feynly" },
  description: "Organize suas trilhas de estudo em módulos e aulas.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        primaryFont.variable,
        plexMono.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
