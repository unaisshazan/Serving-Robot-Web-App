import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FirebaseAnalytics from '@/components/FirebaseAnalytics'
import StructuredData from '@/components/StructuredData'
import Breadcrumbs from '@/components/Breadcrumbs'

const inter = Inter({ subsets: ['latin'] })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premiumauthorservice.web.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'PremiumAuthorService - Professional Ghostwriting Services | Book Writing & Publishing',
    template: '%s | PremiumAuthorService'
  },
  description: 'Professional ghostwriting services for books, memoirs, fiction, and non-fiction. Expert editing, publishing, and marketing services. Transform your ideas into bestsellers with award-winning writers.',
  keywords: [
    'ghostwriting services',
    'book writing services',
    'professional ghostwriters',
    'book editing services',
    'book publishing services',
    'memoir writing',
    'fiction writing',
    'non-fiction writing',
    'book marketing',
    'book cover design',
    'audiobook production',
    'self-publishing',
    'Amazon publishing',
    'bestseller ghostwriting',
    'hire ghostwriter',
    'professional book writing',
    'book writing company',
    'ghostwriting agency',
    'book editing and proofreading',
    'publishing services'
  ],
  authors: [{ name: 'PremiumAuthorService' }],
  creator: 'PremiumAuthorService',
  publisher: 'PremiumAuthorService',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'PremiumAuthorService',
    title: 'PremiumAuthorService - Professional Ghostwriting Services',
    description: 'Transform your ideas into bestsellers with our professional ghostwriting, editing, and publishing services. Award-winning writers ready to help you.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'PremiumAuthorService Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PremiumAuthorService - Professional Ghostwriting Services',
    description: 'Transform your ideas into bestsellers with professional ghostwriting, editing, and publishing services.',
    images: ['/logo.png'],
    creator: '@PremiumAuthorService',
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  category: 'Professional Services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={siteUrl} />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className={inter.className}>
        <StructuredData />
        <FirebaseAnalytics />
        <Header />
        <Breadcrumbs />
        <main className="pt-20 md:pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
