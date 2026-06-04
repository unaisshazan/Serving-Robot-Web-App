'use client'

import Image from 'next/image'
import ServiceDetail from '@/components/ServiceDetail'
import AnimatedSection from '@/components/AnimatedSection'
import { motion } from 'framer-motion'

const services = [
  {
    id: 'ghostwriting',
    title: 'Ghostwriting Services',
    description: 'Transform your ideas into compelling books with our professional ghostwriting services.',
    features: [
      'Fiction & Non-Fiction Writing',
      'Memoirs & Autobiographies',
      'Biographies',
      'Business Books',
      'Self-Help Books',
      'Children\'s Books',
      'E-books & Digital Content',
    ],
    process: [
      'Initial consultation to understand your vision',
      'Detailed outline creation',
      'Chapter-by-chapter writing with regular updates',
      'Revisions based on your feedback',
      'Final polished manuscript',
    ],
  },
  {
    id: 'editing',
    title: 'Editing & Proofreading',
    description: 'Professional editing services to polish your manuscript to perfection.',
    features: [
      'Developmental Editing',
      'Copyediting',
      'Proofreading',
      'Line Editing',
      'Fact-Checking',
      'Manuscript Review',
      'Style Guide Adherence',
    ],
    process: [
      'Comprehensive manuscript review',
      'Structural and content editing',
      'Grammar and style corrections',
      'Consistency checks',
      'Final proofread',
    ],
  },
  {
    id: 'publishing',
    title: 'Publishing Services',
    description: 'Complete publishing support from manuscript to bookshelf.',
    features: [
      'Amazon Publishing (KDP)',
      'Self-Publishing Support',
      'Traditional Publishing Guidance',
      'ISBN Registration',
      'Formatting for Print & Digital',
      'Distribution Setup',
      'Print-on-Demand Services',
    ],
    process: [
      'Publishing platform selection',
      'Manuscript formatting',
      'ISBN and metadata setup',
      'Cover design integration',
      'Distribution channel setup',
      'Launch support',
    ],
  },
  {
    id: 'marketing',
    title: 'Book Marketing',
    description: 'Strategic marketing campaigns to maximize your book\'s reach and sales.',
    features: [
      'Social Media Marketing',
      'Amazon Marketing',
      'Book Launch Campaigns',
      'Press Release Writing',
      'Author Website Development',
      'Email Marketing',
      'Influencer Outreach',
    ],
    process: [
      'Marketing strategy development',
      'Content creation and scheduling',
      'Platform optimization',
      'Campaign execution',
      'Performance tracking and optimization',
    ],
  },
  {
    id: 'design',
    title: 'Cover Design & Formatting',
    description: 'Eye-catching book covers and professional formatting services.',
    features: [
      'Custom Book Cover Design',
      'Interior Formatting',
      'Typography & Layout',
      'Illustration Services',
      'E-book Formatting',
      'Print Layout Design',
      'Brand Identity',
    ],
    process: [
      'Design consultation',
      'Concept development',
      'Multiple design options',
      'Revisions and refinements',
      'Final design delivery',
    ],
  },
  {
    id: 'audiobook',
    title: 'Audiobook Production',
    description: 'Professional audiobook narration and production services.',
    features: [
      'Professional Voice Narration',
      'Audio Editing & Mastering',
      'Multiple Format Support',
      'Quality Assurance',
      'Distribution Setup',
      'Marketing Support',
    ],
    process: [
      'Narrator selection',
      'Recording and production',
      'Quality review',
      'Final audio mastering',
      'Platform distribution',
    ],
  },
]

export default function ServicesPage() {
  const serviceImages: Record<string, string> = {
    ghostwriting: '/ghostwriting-services.png',
    editing: '/editing-proofreading.png',
    marketing: '/book-marketing.png',
    design: '/cover-design.png',
    publishing: '/publishing-services.png',
    audiobook: '/audiobook-production.png',
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection direction="down">
            <div className="text-center max-w-4xl mx-auto">
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Our <span className="text-white drop-shadow-lg">Services</span>
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-gray-100 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Comprehensive writing and publishing solutions to bring your book from concept to bestseller
              </motion.p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="space-y-20 md:space-y-28 lg:space-y-32">
            {services.map((service, index) => (
              <div key={service.id} className="relative">
                {/* Service Image Above Each Service */}
                {serviceImages[service.id] && (
                  <AnimatedSection direction="down" delay={index * 0.1}>
                    <div className="mb-10 md:mb-16 lg:mb-20">
                      <motion.div
                        className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl group"
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -8, scale: 1.01 }}
                      >
                        {/* Gradient Border Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl md:rounded-3xl -z-10 blur-xl"></div>
                        
                        {/* Inner Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                        
                        {/* Image Container with Enhanced Styling */}
                        <div className="relative w-full h-56 sm:h-72 md:h-96 lg:h-[500px] bg-gradient-to-br from-gray-50 to-white p-4 md:p-6 lg:p-8">
                          <div className="relative w-full h-full rounded-xl md:rounded-2xl overflow-hidden shadow-inner">
                            <Image
                              src={serviceImages[service.id]}
                              alt={service.title}
                              fill
                              className="object-contain transition-transform duration-700 group-hover:scale-105"
                              unoptimized
                            />
                          </div>
                        </div>
                        
                        {/* Decorative Corner Elements */}
                        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-primary-500/20 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-primary-500/20 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </motion.div>
                    </div>
                  </AnimatedSection>
                )}
                {/* Service Detail Section */}
                <AnimatedSection direction="up" delay={index * 0.1}>
                  <ServiceDetail service={service} index={index} />
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
