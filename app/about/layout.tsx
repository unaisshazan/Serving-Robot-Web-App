import { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premiumauthorservice.web.app'

export const metadata: Metadata = {
  title: 'About Us - PremiumAuthorService | Professional Ghostwriting Company',
  description: 'Learn about PremiumAuthorService - a team of award-winning ghostwriters, editors, and publishing experts dedicated to helping authors succeed. 1000+ books published, 500+ happy clients.',
  keywords: 'about premium author service, ghostwriting company, professional ghostwriters, book writing team, publishing experts',
  openGraph: {
    title: 'About Us - PremiumAuthorService',
    description: 'Learn about PremiumAuthorService - a team of award-winning ghostwriters, editors, and publishing experts.',
    url: `${siteUrl}/about`,
    type: 'website',
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
