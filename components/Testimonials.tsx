'use client'

import { useState, useEffect } from 'react'
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Published Author',
    content: 'PremiumAuthorService transformed my rough ideas into a compelling memoir. Their attention to detail and understanding of my voice was exceptional.',
    rating: 5,
    delay: 0,
  },
  {
    name: 'Michael Chen',
    role: 'Business Executive',
    content: 'I needed a professional business book but lacked the time to write. The team delivered exactly what I envisioned, and the book has been a huge success.',
    rating: 5,
    delay: 0.1,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Fiction Writer',
    content: 'Working with PremiumAuthorService was a game-changer. They helped me develop my novel from concept to finished manuscript. Highly recommended!',
    rating: 5,
    delay: 0.2,
  },
  {
    name: 'David Thompson',
    role: 'Memoir Author',
    content: 'The ghostwriting team understood my story perfectly. They captured my voice and brought my experiences to life in a way I never could have done alone.',
    rating: 5,
    delay: 0.3,
  },
  {
    name: 'Lisa Anderson',
    role: 'Self-Help Author',
    content: 'From concept to publication, PremiumAuthorService guided me every step of the way. The editing and marketing support was outstanding.',
    rating: 5,
    delay: 0.4,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000) // Change every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection direction="down">
          <div className="text-center mb-12 md:mb-16">
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              What Our <span className="text-gradient">Clients Say</span>
            </motion.h2>
            <motion.p
              className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Don't just take our word for it - hear from authors who've worked with us
            </motion.p>
          </div>
        </AnimatedSection>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg hover:shadow-xl border-2 border-primary-200 hover:border-primary-500 flex items-center justify-center transition-all group"
            aria-label="Previous testimonial"
          >
            <FiChevronLeft className="text-primary-600 group-hover:text-primary-700 text-xl md:text-2xl transition-colors" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg hover:shadow-xl border-2 border-primary-200 hover:border-primary-500 flex items-center justify-center transition-all group"
            aria-label="Next testimonial"
          >
            <FiChevronRight className="text-primary-600 group-hover:text-primary-700 text-xl md:text-2xl transition-colors" />
          </button>

          {/* Carousel Slides */}
          <div className="relative h-[400px] md:h-[450px] overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100/50 h-full flex flex-col items-center justify-center text-center relative overflow-hidden group">
                  {/* Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 via-transparent to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-100/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Stars */}
                  <div className="flex mb-8 gap-1.5 justify-center">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1, type: 'spring' }}
                        whileHover={{ scale: 1.2, rotate: 15 }}
                      >
                        <FiStar className="text-yellow-400 fill-yellow-400 text-2xl md:text-3xl drop-shadow-lg" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 mb-10 italic leading-relaxed text-lg md:text-xl lg:text-2xl max-w-3xl relative z-10">
                    "{testimonials[currentIndex].content}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-gray-200/50 pt-8 w-full max-w-md relative z-10">
                    <p className="font-bold text-xl md:text-2xl text-gray-900 mb-1">{testimonials[currentIndex].name}</p>
                    <p className="text-base md:text-lg text-gray-500">{testimonials[currentIndex].role}</p>
                  </div>

                  {/* Enhanced Decorative Quote Mark */}
                  <div className="absolute top-8 right-8 text-primary-200 text-6xl md:text-8xl font-serif leading-none opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                    "
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6 md:mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary-600 w-8 md:w-10'
                    : 'bg-gray-300 hover:bg-primary-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
