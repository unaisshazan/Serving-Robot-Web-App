'use client'

import Link from 'next/link'
import { FiBook, FiEdit, FiPrinter, FiTrendingUp, FiImage, FiHeadphones } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'
import { analyticsEvents } from '@/lib/firebaseAnalytics'

const services = [
  {
    icon: FiBook,
    title: 'Ghostwriting',
    description: 'Professional book writing services for fiction, non-fiction, memoirs, and more.',
    link: '/services#ghostwriting',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: FiEdit,
    title: 'Editing & Proofreading',
    description: 'Comprehensive editing services to polish your manuscript to perfection.',
    link: '/services#editing',
    color: 'from-teal-600 to-teal-400',
  },
  {
    icon: FiPrinter,
    title: 'Publishing Services',
    description: 'Full publishing support including Amazon, self-publishing, and traditional routes.',
    link: '/services#publishing',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: FiTrendingUp,
    title: 'Book Marketing',
    description: 'Strategic marketing campaigns to maximize your book\'s reach and sales.',
    link: '/services#marketing',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: FiImage,
    title: 'Cover Design',
    description: 'Eye-catching book covers that capture attention and reflect your story.',
    link: '/services#design',
    color: 'from-cyan-400 to-teal-600',
  },
  {
    icon: FiHeadphones,
    title: 'Audiobook Production',
    description: 'Professional audiobook narration and production services.',
    link: '/services#audiobook',
    color: 'from-teal-400 to-cyan-600',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection direction="down">
          <div className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our <span className="text-gradient">Services</span>
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Comprehensive writing and publishing solutions to bring your book from concept to bestseller
            </motion.p>
          </div>
        </AnimatedSection>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Link 
                href={service.link}
                onClick={() => analyticsEvents.serviceClick(service.title)}
              >
                <div className="relative bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-gray-100/50 overflow-hidden group">
                  {/* Enhanced Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`}></div>
                  
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Icon */}
                  <div className="relative mb-6 md:mb-8">
                    <motion.div
                      className={`inline-flex p-4 md:p-5 rounded-xl md:rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg group-hover:shadow-xl`}
                      whileHover={{ rotate: 360, scale: 1.15 }}
                      transition={{ duration: 0.6, type: 'spring' }}
                    >
                      <service.icon className="text-3xl md:text-4xl" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-base md:text-lg">
                      {service.description}
                    </p>
                    <span className="text-primary-600 font-bold inline-flex items-center gap-2 group-hover:gap-3 transition-all text-base md:text-lg">
                      Learn More
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </div>

                  {/* Enhanced Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
