'use client'

import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { analyticsEvents } from '@/lib/firebaseAnalytics'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent"></div>

      {/* SUPER SALE Badge - Floating - Completely hidden on mobile to avoid hiding text */}
      <motion.div
        className="hidden md:block absolute top-20 right-4 md:right-8 z-20"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <div className="relative">
          <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-full p-6 md:p-8 shadow-2xl border-4 border-white/20">
            <div className="text-center">
              <div className="text-white text-xs md:text-sm font-bold uppercase mb-1">SUPER SALE</div>
              <div className="text-white text-3xl md:text-4xl font-black">65%</div>
              <div className="text-white text-xs md:text-sm font-bold uppercase">OFF</div>
            </div>
          </div>
          {/* Pulsing Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary-400/50"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Tagline Box - Added padding on mobile to prevent overlap */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6 px-4 md:px-0"
          >
            <div className="bg-black/60 backdrop-blur-sm px-4 md:px-6 py-2 rounded-lg border border-white/20">
              <p className="text-white text-xs md:text-base font-semibold uppercase tracking-wider">
                TURN YOUR IDEA INTO A BOOK.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
            }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <motion.span
                className="text-white block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Expert Writers,{' '}
                <motion.span
                  className="inline-block relative"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <motion.span
                    className="relative z-10 bg-gradient-to-r from-primary-200 via-white to-primary-200 bg-clip-text text-transparent bg-[length:200%_auto]"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    Fast Delivery
                  </motion.span>
                  {/* Animated underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-primary-300 to-primary-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                  {/* Pulsing glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-primary-400/30 rounded-lg blur-xl -z-10"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.span>
              </motion.span>
              <motion.span
                className="text-white block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                & Free Consultation
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl mb-10 text-gray-100 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Do you aspire to become a best-selling author? Let's collaborate with our experts to benefit from our proven book writing solutions.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {/* Reserve 65% OFF Button - Primary Teal */}
            <Link
              href="/contact"
              onClick={() => analyticsEvents.ctaClick('Reserve 65% OFF', 'Hero')}
              className="group relative bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-xl font-bold text-base md:text-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
            >
              <span className="relative z-10 flex items-center gap-2">
                Reserve 65% OFF
                <span className="w-2 h-2 bg-primary-200 rounded-full animate-pulse"></span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            
            {/* View Package Pricing Button - White with Border */}
            <Link
              href="/services"
              onClick={() => analyticsEvents.ctaClick('View Package Pricing', 'Hero')}
              className="group relative bg-white/10 backdrop-blur-md border-2 border-white text-white px-8 md:px-10 py-4 md:py-5 rounded-xl font-bold text-base md:text-lg overflow-hidden hover:bg-white hover:text-primary-600 transition-all duration-300 flex items-center gap-2"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Package Pricing
                <span className="w-2 h-2 bg-primary-200 rounded-full animate-pulse"></span>
              </span>
            </Link>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {[
              { number: '1000+', label: 'Books Published' },
              { number: '500+', label: 'Happy Clients' },
              { number: '50+', label: 'Bestsellers' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm md:text-base text-gray-200">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}
