import { Metadata } from 'next'
import Hero from '@/components/Hero'
import BookShowcase from '@/components/BookShowcase'
import SocialProof from '@/components/SocialProof'
import ServicesOverview from '@/components/ServicesOverview'
import WhyChooseUs from '@/components/WhyChooseUs'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import LeadCapturePopup from '@/components/LeadCapturePopup'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premiumauthorservice.web.app'

export const metadata: Metadata = {
  title: 'PremiumAuthorService - Professional Ghostwriting Services | Transform Ideas Into Bestsellers',
  description: 'Hire professional ghostwriters for your book. Expert ghostwriting, editing, and publishing services for fiction, non-fiction, memoirs, and biographies. 1000+ books published. Get started today!',
  keywords: 'ghostwriting services, hire ghostwriter, book writing services, professional ghostwriters, book editing, book publishing, memoir writing, fiction writing, bestseller ghostwriting',
  openGraph: {
    title: 'PremiumAuthorService - Professional Ghostwriting Services',
    description: 'Transform your ideas into bestsellers with our professional ghostwriting, editing, and publishing services. Award-winning writers ready to help you.',
    url: siteUrl,
    siteName: 'PremiumAuthorService',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'PremiumAuthorService - Professional Ghostwriting Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PremiumAuthorService - Professional Ghostwriting Services',
    description: 'Transform your ideas into bestsellers with professional ghostwriting services.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default function Home() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <SocialProof />
      <ServicesOverview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />
      <LeadCapturePopup />
    </>
  )
}
