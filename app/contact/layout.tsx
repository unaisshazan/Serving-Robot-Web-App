import { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premiumauthorservice.web.app'

export const metadata: Metadata = {
  title: 'Contact Us - PremiumAuthorService | Get Free Consultation',
  description: 'Contact PremiumAuthorService for a free consultation. Discuss your book project with our expert ghostwriters and publishing team. Get started today!',
  keywords: 'contact ghostwriter, free consultation, book writing consultation, ghostwriting quote, hire ghostwriter',
  openGraph: {
    title: 'Contact Us - PremiumAuthorService',
    description: 'Contact PremiumAuthorService for a free consultation. Discuss your book project with our expert team.',
    url: `${siteUrl}/contact`,
    type: 'website',
  },
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
