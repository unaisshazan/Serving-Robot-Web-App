'use client'

import Link from 'next/link'
import { FiAward, FiUsers, FiBook, FiTarget, FiCheckCircle, FiShield, FiDollarSign, FiClock } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/AnimatedSection'

const stats = [
  { icon: FiBook, number: '1000+', label: 'Books Published', color: 'from-teal-500 to-cyan-500' },
  { icon: FiUsers, number: '500+', label: 'Happy Clients', color: 'from-cyan-500 to-teal-500' },
  { icon: FiAward, number: '50+', label: 'Bestsellers', color: 'from-teal-600 to-cyan-600' },
  { icon: FiTarget, number: '98%', label: 'Satisfaction Rate', color: 'from-cyan-600 to-teal-600' },
]

const values = [
  {
    icon: FiCheckCircle,
    title: 'Quality First',
    description: 'We never compromise on quality, ensuring every project meets the highest standards.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: FiShield,
    title: 'Client Confidentiality',
    description: 'Your ideas and work are protected with strict non-disclosure agreements.',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: FiDollarSign,
    title: 'Transparency',
    description: 'Clear communication and honest pricing with no hidden fees.',
    color: 'from-teal-600 to-cyan-600',
  },
  {
    icon: FiClock,
    title: 'Dedication',
    description: 'We\'re committed to your success and work tirelessly until you\'re satisfied.',
    color: 'from-cyan-600 to-teal-600',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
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
                About <span className="text-white drop-shadow-lg">PremiumAuthorService</span>
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-gray-100 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                We are a team of passionate writers, editors, and publishing experts dedicated to helping authors transform their ideas into bestsellers.
              </motion.p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 -mt-8 md:-mt-10 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} direction="up" delay={index * 0.1}>
                <motion.div
                  className="bg-white rounded-2xl md:rounded-3xl shadow-xl p-6 md:p-8 text-center hover:shadow-2xl transition-all duration-500 border border-gray-100/50 group relative overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}></div>
                  
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <motion.div
                    className={`inline-flex p-3 md:p-4 rounded-xl md:rounded-2xl bg-gradient-to-br ${stat.color} text-white mb-4 md:mb-6 shadow-lg group-hover:shadow-xl`}
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                  >
                    <stat.icon className="text-2xl md:text-3xl" />
                  </motion.div>
                  <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-2 group-hover:from-primary-700 group-hover:to-primary-800 transition-all duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-gray-600 font-semibold group-hover:text-primary-600 transition-colors">{stat.label}</div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-12 md:space-y-16 lg:space-y-20">
            {/* Our Story */}
            <AnimatedSection direction="up">
              <motion.div
                className="bg-white rounded-3xl shadow-xl hover:shadow-2xl p-8 md:p-12 lg:p-16 border border-gray-100/50 relative overflow-hidden group transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary-100/30 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-100/30 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <motion.h2
                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:mb-8 bg-gradient-to-r from-gray-900 via-primary-700 to-primary-600 bg-clip-text text-transparent"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    Our Story
                  </motion.h2>
                  <div className="space-y-5 md:space-y-6 text-gray-700 leading-relaxed text-base md:text-lg lg:text-xl">
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      PremiumAuthorService was founded with a simple mission: to help aspiring authors and thought leaders share their stories with the world. We recognized that many people have incredible ideas and experiences worth sharing, but lack the time, expertise, or resources to write a book.
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      Our team consists of award-winning authors, experienced editors, and publishing industry veterans who have worked with major publishing houses and bestselling authors. We combine this expertise with a passion for storytelling to deliver exceptional results.
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                      Over the years, we've helped hundreds of clients publish their books, from debut authors to established business leaders. Our commitment to quality, confidentiality, and client satisfaction has made us a trusted partner in the publishing industry.
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Our Mission */}
            <AnimatedSection direction="up" delay={0.2}>
              <motion.div
                className="bg-gradient-to-br from-primary-50 via-cyan-50 to-primary-50 rounded-3xl shadow-xl hover:shadow-2xl p-8 md:p-12 lg:p-16 border border-primary-100/50 relative overflow-hidden group transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
              >
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 via-cyan-200/20 to-primary-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-primary-200/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-cyan-200/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <motion.h2
                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:mb-8 bg-gradient-to-r from-primary-700 via-primary-600 to-cyan-600 bg-clip-text text-transparent"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    Our Mission
                  </motion.h2>
                  <div className="space-y-5 md:space-y-6 text-gray-700 leading-relaxed text-base md:text-lg lg:text-xl">
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      Our mission is to democratize book publishing by making professional writing and publishing services accessible to everyone. We believe that every story deserves to be told, and we're here to help bring those stories to life.
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      We're committed to maintaining the highest standards of quality, ensuring that every book we help create meets professional publishing standards. At the same time, we work closely with our clients to ensure their unique voice and vision shine through in the final product.
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Our Values */}
            <AnimatedSection direction="up" delay={0.3}>
              <div>
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-12 md:mb-16 text-center bg-gradient-to-r from-gray-900 via-primary-700 to-primary-600 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Our Values
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  {values.map((value, index) => (
                    <AnimatedSection key={index} direction="up" delay={0.4 + index * 0.1}>
                      <motion.div
                        className="bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl p-8 md:p-10 border border-gray-100/50 transition-all duration-500 group h-full relative overflow-hidden"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                      >
                        {/* Gradient Background on Hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}></div>
                        
                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <motion.div
                          className={`inline-flex p-4 md:p-5 rounded-xl md:rounded-2xl bg-gradient-to-br ${value.color} text-white mb-6 shadow-lg group-hover:shadow-xl`}
                          whileHover={{ rotate: 360, scale: 1.15 }}
                          transition={{ duration: 0.6, type: 'spring' }}
                        >
                          <value.icon className="text-3xl md:text-4xl" />
                        </motion.div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary-600 transition-colors">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                          {value.description}
                        </p>
                      </motion.div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection direction="up">
            <motion.div
              className="max-w-5xl mx-auto bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-3xl shadow-2xl p-10 md:p-12 lg:p-16 text-center text-white relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
            >
              {/* Enhanced Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-72 h-72 md:w-96 md:h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 md:w-96 md:h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-400 rounded-full mix-blend-overlay filter blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>
              </div>

              {/* Decorative Grid Pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>

              <div className="relative z-10">
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Ready to Work With Us?
                </motion.h2>
                <motion.p
                  className="text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 md:mb-10 leading-relaxed max-w-3xl mx-auto"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Let's discuss your book project and see how we can help bring your vision to life.
                </motion.p>
                <Link href="/contact">
                  <motion.div
                    className="inline-block bg-white text-primary-600 px-10 md:px-12 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-lg md:text-xl hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl group/btn"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started Today
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
