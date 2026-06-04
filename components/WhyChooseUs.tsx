'use client'

import { FiAward, FiUsers, FiClock, FiShield, FiDollarSign, FiCheckCircle } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const features = [
  {
    icon: FiAward,
    title: 'Award-Winning Writers',
    description: 'Our team includes bestselling authors and industry experts',
    delay: 0,
  },
  {
    icon: FiUsers,
    title: '1000+ Happy Clients',
    description: 'Trusted by authors worldwide to deliver exceptional results',
    delay: 0.1,
  },
  {
    icon: FiClock,
    title: 'Timely Delivery',
    description: 'We meet deadlines without compromising on quality',
    delay: 0.2,
  },
  {
    icon: FiShield,
    title: '100% Confidentiality',
    description: 'Your ideas and work are protected with strict NDAs',
    delay: 0.3,
  },
  {
    icon: FiDollarSign,
    title: 'Affordable Pricing',
    description: 'Competitive rates with flexible payment plans',
    delay: 0.4,
  },
  {
    icon: FiCheckCircle,
    title: 'Satisfaction Guaranteed',
    description: 'We work until you\'re completely satisfied with the result',
    delay: 0.5,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <AnimatedSection direction="down">
          <div className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Choose <span className="text-gradient">PremiumAuthorService</span>?
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We combine expertise, dedication, and passion to deliver exceptional results
            </motion.p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <AnimatedSection key={index} direction="up" delay={feature.delay}>
              <motion.div
                className="text-center p-8 md:p-10 rounded-2xl md:rounded-3xl bg-gradient-to-br from-gray-50 via-white to-gray-50 hover:shadow-2xl transition-all duration-500 group border border-gray-100/50 relative overflow-hidden h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: feature.delay }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-cyan-50 to-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-100/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <motion.div
                  className="inline-flex p-4 md:p-5 rounded-full bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white mb-6 md:mb-8 shadow-lg group-hover:shadow-xl"
                  whileHover={{ rotate: 360, scale: 1.15 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                >
                  <feature.icon className="text-3xl md:text-4xl" />
                </motion.div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                  {feature.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
