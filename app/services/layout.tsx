import { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premiumauthorservice.web.app'

export const metadata: Metadata = {
  title: 'Our Services - PremiumAuthorService | Ghostwriting, Editing & Publishing',
  description: 'Comprehensive ghostwriting services including book writing, editing, publishing, marketing, cover design, and audiobook production. Professional services for all your book needs.',
  keywords: 'ghostwriting services, book writing, editing services, publishing services, book marketing, cover design, audiobook production, book editing, proofreading',
  openGraph: {
    title: 'Our Services - PremiumAuthorService',
    description: 'Comprehensive ghostwriting services including book writing, editing, publishing, marketing, cover design, and audiobook production.',
    url: `${siteUrl}/services`,
    type: 'website',
  },
  alternates: {
    canonical: `${siteUrl}/services`,
  },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
