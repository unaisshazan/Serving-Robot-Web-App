'use client'

import { FiCheck } from 'react-icons/fi'
import { motion } from 'framer-motion'

interface Service {
  id: string
  title: string
  description: string
  features: string[]
  process: string[]
}

export default function ServiceDetail({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <section id={service.id} className="scroll-mt-20">
      <motion.div
        className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 md:p-12 lg:p-16 border border-gray-100/50 overflow-hidden relative group"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -8 }}
      >
        {/* Enhanced Gradient Background on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-cyan-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
        
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10 blur-2xl"></div>

        {/* Header Section with Enhanced Typography */}
        <div className="mb-10 md:mb-12 relative">
          {/* Decorative Line */}
          <div className="absolute -top-4 left-0 w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-gray-900 via-primary-700 to-primary-600 bg-clip-text text-transparent leading-tight"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {service.title}
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-3xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {service.description}
            </motion.p>
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
          {/* Features */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Section Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            <div className="relative p-6 md:p-8 rounded-2xl border border-gray-100/50 bg-white/50 backdrop-blur-sm group-hover:bg-white/80 transition-all duration-500">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="w-1.5 h-10 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-700 rounded-full shadow-lg"></span>
                <span className="bg-gradient-to-r from-gray-900 to-primary-700 bg-clip-text text-transparent">
                  What's Included
                </span>
              </h3>
              <ul className="space-y-5">
                {service.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-4 group/item p-3 rounded-xl hover:bg-primary-50/50 transition-all duration-300"
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.06 }}
                  >
                    <motion.div
                      className="mt-0.5 p-2 rounded-full bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white flex-shrink-0 shadow-md group-hover/item:scale-110 group-hover/item:shadow-lg transition-all duration-300"
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <FiCheck className="w-4 h-4 md:w-5 md:h-5" />
                    </motion.div>
                    <span className="text-gray-700 md:text-lg leading-relaxed group-hover/item:text-primary-700 group-hover/item:font-semibold transition-all duration-300 pt-0.5">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Process */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Section Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            <div className="relative p-6 md:p-8 rounded-2xl border border-gray-100/50 bg-white/50 backdrop-blur-sm group-hover:bg-white/80 transition-all duration-500">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="w-1.5 h-10 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-700 rounded-full shadow-lg"></span>
                <span className="bg-gradient-to-r from-gray-900 to-primary-700 bg-clip-text text-transparent">
                  Our Process
                </span>
              </h3>
              <ol className="space-y-5">
                {service.process.map((step, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-4 group/item p-3 rounded-xl hover:bg-cyan-50/50 transition-all duration-300"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.06 }}
                  >
                    <motion.span
                      className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-sm md:text-base font-bold flex-shrink-0 shadow-lg group-hover/item:scale-110 group-hover/item:shadow-xl transition-all duration-300"
                      whileHover={{ rotate: 360, scale: 1.15 }}
                      transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                    >
                      {index + 1}
                    </motion.span>
                    <span className="text-gray-700 md:text-lg leading-relaxed pt-1.5 group-hover/item:text-primary-700 group-hover/item:font-semibold transition-all duration-300">
                      {step}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 md:w-56 md:h-56 bg-gradient-to-br from-primary-200/40 to-primary-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-gradient-to-tr from-cyan-200/40 to-cyan-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
        
        {/* Corner Accents */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-4 left-4 w-2 h-2 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </motion.div>
    </section>
  )
}
