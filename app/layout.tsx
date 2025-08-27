import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Prompt Sharing With You",
  description: "Explore, copy, feel free to change it into a prompt that suits you.",
  generator: "Itsuki Lin",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
* {
  font-family: ${GeistSans.style.fontFamily}, ui-sans-serif, system-ui, sans-serif;
}
        `}</style>
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
