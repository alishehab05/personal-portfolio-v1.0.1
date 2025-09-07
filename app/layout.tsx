import type React from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
// import { ViewTransitions } from "next-view-transitions"

export const dynamic = "force-static"
export const revalidate = 30

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const _vercel_url_env_name = "VERCEL_URL"
const isMainV0 = process.env[_vercel_url_env_name]?.startsWith("preview-portfolio-template-kzmm0b49zy6f1s58xo4m")

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="2xl:max-w-[1920px] mx-auto">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
