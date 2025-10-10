import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import PostHogProvider from '@/components/PostHogProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://profitpulse.aipomage.com'),
  title: 'Profit Pulse - Shopify Profit Calculator',
  description: 'Most Shopify founders think they\'re profitable — until they check their Profit Pulse. Get your estimated profitability score in 10 seconds based on common Shopify conventions.',
  keywords: 'shopify, profitability, profit calculator, ecommerce, business metrics, cash flow, profit estimate',
  authors: [{ name: 'Tunde Oduguwa' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
  themeColor: '#2563eb',
  openGraph: {
    title: 'Profit Pulse - Shopify Profit Calculator',
    description: 'Get your estimated profitability score in 10 seconds based on common Shopify cost conventions used by 90% of merchants.',
    type: 'website',
    url: 'https://profitpulse.aipomage.com',
    siteName: 'Profit Pulse',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Profit Pulse - Shopify Profit Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Profit Pulse - Shopify Profit Calculator',
    description: 'Most Shopify founders think they\'re profitable — until they check their estimated Profit Pulse score.',
    images: ['/og-image.svg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  )
}