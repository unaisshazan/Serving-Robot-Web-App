export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'PremiumAuthorService',
    alternateName: 'Premium Author Service',
    url: 'https://premiumauthorservice.web.app',
    logo: 'https://premiumauthorservice.web.app/logo.png',
    description: 'Professional ghostwriting services for books, memoirs, fiction, and non-fiction. Expert editing, publishing, and marketing services.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'Customer Service',
      email: 'info@premiumauthorservice.com',
      availableLanguage: 'English',
    },
    sameAs: [
      // Add your social media profiles here
      // 'https://www.facebook.com/premiumauthorservice',
      // 'https://twitter.com/premiumauthorservice',
      // 'https://www.linkedin.com/company/premiumauthorservice',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '500',
      bestRating: '5',
      worstRating: '1',
    },
    priceRange: '$$',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Ghostwriting Services',
    provider: {
      '@type': 'ProfessionalService',
      name: 'PremiumAuthorService',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Ghostwriting Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Book Ghostwriting',
            description: 'Professional book writing services for fiction, non-fiction, memoirs, and biographies',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Book Editing & Proofreading',
            description: 'Comprehensive editing services to polish your manuscript to perfection',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Book Publishing Services',
            description: 'Full publishing support including Amazon, self-publishing, and traditional routes',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Book Marketing',
            description: 'Strategic marketing campaigns to maximize your book\'s reach and sales',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Book Cover Design',
            description: 'Eye-catching book covers that capture attention and reflect your story',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Audiobook Production',
            description: 'Professional audiobook narration and production services',
          },
        },
      ],
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PremiumAuthorService',
    url: 'https://premiumauthorservice.web.app',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://premiumauthorservice.web.app/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
