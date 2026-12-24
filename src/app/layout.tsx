import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { SITE } from "@/config/site"
import "@/styles/globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.seo.url),
  title: {
    default: SITE.seo.title,
    template: SITE.seo.titleTemplate
  },
  description: SITE.seo.description,
  keywords: [...SITE.seo.keywords],
  applicationName: SITE.info.name,
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  creator: SITE.author.name,
  openGraph: {
    type: "website",
    siteName: SITE.info.name,
    title: SITE.seo.title,
    description: SITE.seo.description,
    url: SITE.seo.url,
    locale: SITE.seo.locale
  },
  twitter: {
    card: "summary",
    title: SITE.seo.title,
    description: SITE.seo.description,
    creator: SITE.author.twitterHandle
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={SITE.seo.lang}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
