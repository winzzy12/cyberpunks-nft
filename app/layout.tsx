import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Providers from './providers'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import './globals.css'
import { SITE_CONFIG } from '@/lib/constants'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Cyberpunk NFT Collection`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: ['NFT', 'Cyberpunk', 'Ethereum', 'Crypto', 'Web3', 'Digital Art', 'Collectibles'],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} — Cyberpunk NFT Collection`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Cyberpunk NFT Collection`,
    description: SITE_CONFIG.description,
    creator: `@${SITE_CONFIG.twitter}`,
    images: ['/images/og-image.png'],
  },
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-dark-950 font-sans antialiased">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
