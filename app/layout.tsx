import type React from "react"
import type { Metadata } from "next"
import { Manrope, Sora, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Suguna P J | Full Stack Developer: React, Next.js, Django, LLM & RAG",
  description:
    "Suguna P J is a Full Stack Developer with 1.5 years of experience building production web apps and AI-powered tools with React.js, Next.js, Django, FastAPI, PostgreSQL, LLMs and RAG.",
  keywords: [
    "Suguna P J",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "LLM",
    "RAG",
    "Python",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${sora.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
