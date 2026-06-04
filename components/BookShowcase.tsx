'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'

export default function BookShowcase() {
  // Published book covers - using actual book cover images
  const books = [
    { 
      image: '/book-1.png', 
      title: 'The Beautiful Survivor', 
      genre: 'Romance/Memoir' 
    },
    { 
      image: '/book-2.png', 
      title: 'Rogue Marine', 
      genre: 'Thriller/Action' 
    },
    { 
      image: '/book-3.png', 
      title: 'The Only Behaviour', 
      genre: 'Self-Help' 
    },
    { 
      image: '/book-5.png', 
      title: 'Mystery Unveiled', 
      genre: 'Mystery' 
    },
  ]

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Wooden Shelf Background - Using primary colors */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-primary-800 via-primary-900 to-primary-950 opacity-90">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNIDAgNTAgTCAxMDAgNTAiIHN0cm9rZT0iIzc1NjM0MSIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMyIvPjwvc3ZnPg==')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Published Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore some of our successful book projects that have helped authors achieve their publishing dreams
            </p>
          </div>
        </AnimatedSection>

        {/* Book Covers Grid */}
        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
            {books.map((book, index) => (
              <AnimatedSection key={index} delay={index * 0.1} direction="up">
                <motion.div
                  className="relative group cursor-pointer"
                  whileHover={{ y: -10, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Book Cover Image */}
                  <div className="relative h-56 sm:h-64 md:h-72 lg:h-80 xl:h-96 rounded-xl md:rounded-2xl overflow-hidden shadow-xl transform transition-all duration-500 group-hover:shadow-2xl bg-white border-2 border-gray-100 group-hover:border-primary-200">
                    <Image
                      src={book.image}
                      alt={`${book.title} - ${book.genre}`}
                      width={300}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                    
                    {/* Enhanced Overlay with Title and Genre */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                        <h3 className="text-white font-bold text-sm sm:text-base md:text-lg leading-tight mb-2 drop-shadow-2xl">
                          {book.title}
                        </h3>
                        <p className="text-white/90 text-xs sm:text-sm drop-shadow-lg">
                          {book.genre}
                        </p>
                      </div>
                    </div>

                    {/* Enhanced Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-primary-400/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
                  </div>

                  {/* Enhanced Book Shadow */}
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-4/5 h-3 bg-black/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-300/30 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}
