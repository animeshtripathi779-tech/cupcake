import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Lato, Geist_Mono } from "next/font/google"
import "./globals.css"
import { FloatingHearts } from "@/components/floating-hearts"

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
})
const sans = Lato({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["100", "300", "400", "700", "900"],
})
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "For Happiness | Our Anniversary",
  description: "A digital love letter and celebration of our journey together.",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${sans.variable} ${serif.variable} ${geistMono.variable} antialiased`}>
        <main className="min-h-screen bg-background relative overflow-hidden">
          <FloatingHearts />
          <div className="max-w-4xl mx-auto pt-6 sm:pt-12 pb-20 sm:pb-32 px-4 sm:px-6">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
