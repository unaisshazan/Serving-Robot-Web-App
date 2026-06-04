import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PremiumAuthorService - Professional Ghostwriting Services',
    short_name: 'PremiumAuthorService',
    description: 'Professional ghostwriting services for books, memoirs, fiction, and non-fiction. Transform your ideas into bestsellers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#14b8a6',
    icons: [
      {
        src: '/logo.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
