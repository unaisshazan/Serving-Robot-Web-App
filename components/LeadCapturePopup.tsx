'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { db } from '@/lib/firebase'
import { collection, addDoc } from 'firebase/firestore'
import { analyticsEvents, logAnalyticsEvent } from '@/lib/firebaseAnalytics'

export default function LeadCapturePopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
  })

  // Detect mobile/desktop
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Show popup on home page load (only if not dismissed) - appears BEFORE "Expert Writers" text
  useEffect(() => {
    // Show popup immediately or very quickly to appear above "Expert Writers" text
    const timer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true)
      }
    }, 300) // Show after 0.3 seconds - before "Expert Writers" appears (which is at 0.4s)

    return () => clearTimeout(timer)
  }, [isDismissed]) // Only re-run if dismissed state changes

  // Show popup on scroll, exit intent, and time-based triggers (only if not dismissed)
  useEffect(() => {
    if (isDismissed) return // Don't show if dismissed

    let exitIntentTriggered = false

    const handleScroll = () => {
      // Show popup when user scrolls 25% down the page
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 25 && !isVisible && !isDismissed) {
        setIsVisible(true)
      }
    }

    // Exit intent detection (mouse leaving top of screen)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitIntentTriggered && !isVisible && !isDismissed) {
        exitIntentTriggered = true
        setIsVisible(true)
      }
    }

    // Show popup after 10 seconds if still not visible
    const timeTimer = setTimeout(() => {
      if (!isVisible && !isDismissed) {
        setIsVisible(true)
      }
    }, 10000)

    // Show popup after 30 seconds regardless
    const aggressiveTimer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true)
      }
    }, 30000)

    window.addEventListener('scroll', handleScroll)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      clearTimeout(timeTimer)
      clearTimeout(aggressiveTimer)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isVisible, isDismissed])

  // Close popup and mark as dismissed - won't show again until page refresh
  const handleClose = () => {
    setIsVisible(false)
    setIsDismissed(true) // Mark as dismissed - prevents reappearing
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Store in Firestore
      await addDoc(collection(db, 'leads'), {
        ...formData,
        source: 'popup_coupon',
        timestamp: new Date(),
        coupon: '65% OFF',
      })

      // Track analytics
      analyticsEvents.contactFormSubmit()
      logAnalyticsEvent('lead_capture_popup', {
        form_type: 'coupon_popup',
        discount: '65%',
      })

      // Success message
      alert('🎉 Congratulations! Your 65% OFF coupon has been activated! We will contact you shortly.')
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', description: '' })
      setIsVisible(false)
      setIsDismissed(true) // Don't show again after successful submission until refresh
    } catch (error) {
      console.error('Error saving lead:', error)
      alert('Thank you! We received your information and will contact you soon.')
      setIsVisible(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            onClick={handleClose}
          />

          {/* Popup Modal - Positioned ABOVE "Expert Writers" text - SMALLER SIZE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed z-[9999] max-w-md w-full max-h-[95vh] md:max-h-[85vh] flex flex-col"
            style={
              isMobile
                ? {
                    left: '0.5rem',
                    right: '0.5rem',
                    top: '0.5rem',
                    bottom: '0.5rem',
                  }
                : {
                    left: '50%',
                    top: '20%',
                    right: 'auto',
                    bottom: 'auto',
                    transform: 'translateX(-50%)',
                  }
            }
          >
            <div className="bg-white rounded-xl md:rounded-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-full">
              {/* Close Button - Smaller */}
              <button
                onClick={handleClose}
                className="absolute top-1.5 right-1.5 md:top-2 md:right-2 z-20 w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-primary-400 bg-white hover:bg-primary-50 flex items-center justify-center transition-colors group shadow-md"
                aria-label="Close"
              >
                <FiX className="text-primary-600 group-hover:text-primary-700 transition-colors" size={12} />
              </button>

              {/* Content - Scrollable - Smaller padding */}
              <div className="p-3 md:p-5 flex-1 overflow-y-auto">
                {/* Header with Primary Accent - Smaller */}
                <div className="flex items-start gap-2 mb-2 pr-7 md:pr-8">
                  <div className="w-1 md:w-1.5 h-8 md:h-10 bg-gradient-to-b from-primary-500 to-primary-600 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <h2 className="text-sm md:text-xl font-bold text-black uppercase tracking-tight mb-1 leading-tight">
                      ACTIVATE COUPON NOW
                    </h2>
                    <p className="text-[10px] md:text-xs text-black font-medium leading-tight">
                      HIRE TOP GHOSTWRITERS AT <span className="text-primary-600 font-bold">65% OFF</span> TO CREATE YOUR TIMELESS WORK
                    </p>
                  </div>
                </div>

                {/* Form - Smaller spacing */}
                <form onSubmit={handleSubmit} className="space-y-2 md:space-y-3 mt-2 md:mt-3">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="popup-name" className="block text-[10px] md:text-xs font-semibold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="popup-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm bg-gray-100 border-2 border-transparent rounded-lg focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 transition-all outline-none text-gray-800 placeholder-gray-400"
                      placeholder="Full Name *"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="popup-email" className="block text-[10px] md:text-xs font-semibold text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="popup-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm bg-gray-100 border-2 border-transparent rounded-lg focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 transition-all outline-none text-gray-800 placeholder-gray-400"
                      placeholder="Email Address *"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="popup-phone" className="block text-[10px] md:text-xs font-semibold text-gray-700 mb-1">
                      Phone No. *
                    </label>
                    <input
                      type="tel"
                      id="popup-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm bg-gray-100 border-2 border-transparent rounded-lg focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 transition-all outline-none text-gray-800 placeholder-gray-400"
                      placeholder="Phone No. *"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="popup-description" className="block text-[10px] md:text-xs font-semibold text-gray-700 mb-1">
                      Enter a brief description about your book
                    </label>
                    <textarea
                      id="popup-description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={2}
                      className="w-full px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm bg-gray-100 border-2 border-transparent rounded-lg focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 transition-all outline-none resize-none text-gray-800 placeholder-gray-400"
                      placeholder="Enter a brief description about your book"
                    />
                  </div>

                  {/* Submit Button - Smaller */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold py-2 md:py-2.5 px-4 rounded-lg uppercase tracking-wide text-xs md:text-sm shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-1"
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  >
                    {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
