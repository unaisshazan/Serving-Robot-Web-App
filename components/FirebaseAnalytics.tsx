'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { analyticsEvents } from '@/lib/firebaseAnalytics'

export default function FirebaseAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    // Track page view on route change
    if (pathname) {
      analyticsEvents.pageView(pathname)
    }
  }, [pathname])

  useEffect(() => {
    // Track scroll depth
    let maxScroll = 0
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      )
      
      // Track at 25%, 50%, 75%, 100%
      if (scrollPercent >= 25 && maxScroll < 25) {
        analyticsEvents.scrollDepth(25)
        maxScroll = 25
      } else if (scrollPercent >= 50 && maxScroll < 50) {
        analyticsEvents.scrollDepth(50)
        maxScroll = 50
      } else if (scrollPercent >= 75 && maxScroll < 75) {
        analyticsEvents.scrollDepth(75)
        maxScroll = 75
      } else if (scrollPercent >= 100 && maxScroll < 100) {
        analyticsEvents.scrollDepth(100)
        maxScroll = 100
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return null
}
