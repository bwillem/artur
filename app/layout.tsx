import type { Metadata } from 'next'
import { Inter, Jost } from 'next/font/google'
import type { ReactNode } from 'react'
import Footer from '@/components/footer'
import Header from '@/components/header'
import { site } from '@/content/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jost = Jost({ subsets: ['latin'], variable: '--font-jost' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jost.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
