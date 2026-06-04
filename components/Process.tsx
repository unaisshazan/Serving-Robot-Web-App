'use client'

import { FiMessageSquare, FiFileText, FiEdit, FiCheckCircle } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const steps = [
  {
    number: '01',
    icon: FiMessageSquare,
    title: 'Consultation',
    description: 'We discuss your vision, goals, and requirements in detail',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    number: '02',
    icon: FiFileText,
    title: 'Planning & Outline',
    description: 'Create a comprehensive outline and project roadmap',
    color: 'from-teal-600 to-teal-400',
  },
  {
    number: '03',
    icon: FiEdit,
    title: 'Writing & Editing',
    description: 'Expert writers craft your story with regular updates and revisions',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    number: '04',
    icon: FiCheckCircle,
    title: 'Final Delivery',
    description: 'Receive your polished manuscript ready for publishing',
    color: 'from-teal-500 to-emerald-500',
  },
]

export default function Process() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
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
              Our <span className="text-gradient">Process</span>
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A streamlined approach to bring your book from concept to completion
            </motion.p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) - Adjusted to connect badges */}
          <div className="hidden lg:block absolute top-8 md:top-10 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200 -z-10"></div>

          {steps.map((step, index) => (
            <AnimatedSection key={index} direction="up" delay={index * 0.1}>
              <div className="relative pt-8 md:pt-10">
                {/* Enhanced Number Badge - Positioned outside card to ensure visibility */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20">
                  <motion.div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-extrabold text-xl md:text-2xl shadow-2xl border-4 border-white`}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.15, rotate: 360 }}
                  >
                    {step.number}
                  </motion.div>
                </div>
                
                <motion.div
                  className="relative bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-xl text-center hover:shadow-2xl transition-all duration-500 group border border-gray-100/50 overflow-hidden mt-6 md:mt-8"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                >

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 rounded-bl-full transition-opacity duration-500`}></div>

                  {/* Icon */}
                  <motion.div
                    className={`mt-4 md:mt-6 mb-6 md:mb-8 inline-flex p-4 md:p-5 rounded-xl md:rounded-2xl bg-gradient-to-br ${step.color} text-white shadow-lg group-hover:shadow-xl`}
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                  >
                    <step.icon className="text-3xl md:text-4xl" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-primary-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                    {step.description}
                  </p>

                  {/* Enhanced Hover Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 rounded-2xl md:rounded-3xl transition-opacity duration-500 -z-10`}></div>
                </motion.div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
