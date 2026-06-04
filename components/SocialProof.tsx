'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/AnimatedSection'

export default function SocialProof() {
  const testimonials = [
    {
      source: 'NEWSQUEST',
      quote: 'Get Top Quality Content Writing Services.',
      logo: '📰',
    },
    {
      source: 'The Guardian',
      quote: 'Best Features: Time & Quality.',
      logo: '📖',
    },
    {
      source: 'Forbes',
      quote: 'Professional Ghostwriting at Its Finest.',
      logo: '💼',
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 flex-wrap">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center max-w-xs p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white hover:shadow-xl transition-all duration-500 border border-gray-100/50 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-cyan-50/50 to-primary-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl md:rounded-3xl -z-10"></div>
                
                <motion.div
                  className="text-5xl md:text-6xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {item.logo}
                </motion.div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors">
                  {item.source}
                </h3>
                <p className="text-base md:text-lg text-gray-600 italic leading-relaxed">
                  "{item.quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
