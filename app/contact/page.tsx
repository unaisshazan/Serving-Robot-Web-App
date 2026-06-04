'use client'

import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/AnimatedSection'
import { analyticsEvents } from '@/lib/firebaseAnalytics'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Track form submission
    analyticsEvents.contactFormSubmit()
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
    setIsSubmitting(false)
  }
  
  const handleFormStart = () => {
    analyticsEvents.contactFormStart()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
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
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Contact <span className="text-white drop-shadow-lg">Us</span>
              </motion.h1>
              <motion.p
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 leading-relaxed px-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Get in touch with us to discuss your book project. We're here to help bring your story to life.
              </motion.p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-8 md:py-16 lg:py-24 -mt-8 md:-mt-10 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Mobile-First: Stack on mobile, side-by-side on desktop */}
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12 max-w-6xl mx-auto w-full">
            
            {/* Contact Information - Full width on mobile, half on desktop */}
            <div className="w-full lg:w-1/2">
              <AnimatedSection direction="left" delay={0.2}>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3 md:mb-4 text-gray-900">Get In Touch</h2>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      We're here to help you bring your book idea to life. Reach out to us through any of these channels.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { icon: FiMail, title: 'Email', content: 'info@premiumauthorservice.com', href: 'mailto:info@premiumauthorservice.com' },
                      { icon: FiPhone, title: 'Phone', content: '+1 (555) 123-4567', href: 'tel:+15551234567' },
                      { icon: FiMapPin, title: 'Office Hours', content: 'Monday - Friday: 9 AM - 6 PM EST', href: null },
                    ].map((item, index) => (
                      <motion.a
                        key={index}
                        href={item.href || undefined}
                        className="flex items-start gap-3 sm:gap-4 p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white hover:shadow-xl transition-all duration-500 group border border-gray-200/50 relative overflow-hidden"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ x: 5, scale: 1.02, y: -3 }}
                      >
                        {/* Enhanced Hover Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-cyan-50 to-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                        
                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-100/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <motion.div
                          className="p-3 sm:p-4 md:p-5 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white shadow-lg group-hover:shadow-xl flex-shrink-0"
                          whileHover={{ rotate: 360, scale: 1.15 }}
                          transition={{ duration: 0.6, type: 'spring' }}
                        >
                          <item.icon className="text-xl sm:text-2xl md:text-3xl" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold mb-2 text-lg sm:text-xl md:text-2xl group-hover:text-primary-600 transition-colors">{item.title}</h3>
                          <p className="text-sm sm:text-base md:text-lg text-gray-600 break-words group-hover:text-gray-700 transition-colors">{item.content}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>

                  <motion.div
                    className="bg-gradient-to-br from-primary-50 via-cyan-50 to-primary-50 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 border border-primary-200/50 shadow-xl hover:shadow-2xl relative overflow-hidden group transition-all duration-500"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -3 }}
                  >
                    {/* Enhanced Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 -z-10"></div>
                    <div className="absolute bottom-0 left-0 w-28 h-28 sm:w-36 sm:h-36 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 -z-10"></div>
                    
                    {/* Animated Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 via-cyan-200/20 to-primary-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                    
                    <div className="relative z-10">
                      <h3 className="font-bold mb-3 sm:mb-4 text-xl sm:text-2xl md:text-3xl text-primary-700 group-hover:text-primary-800 transition-colors">Free Consultation</h3>
                      <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed group-hover:text-gray-800 transition-colors">
                        Schedule a free 30-minute consultation to discuss your book project, ask questions, and learn how we can help you achieve your publishing goals.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form - Full width on mobile, half on desktop */}
            <div className="w-full lg:w-1/2">
              <AnimatedSection direction="right" delay={0.3}>
                <motion.div
                  className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl border border-gray-200/50 relative overflow-hidden group w-full transition-all duration-500"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5 }}
                >
                  {/* Enhanced Decorative Background */}
                  <div className="absolute top-0 right-0 w-40 h-40 sm:w-56 sm:h-56 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 -z-10"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 -z-10"></div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 via-transparent to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  
                  <div className="relative z-10 w-full">
                    <motion.h3
                      className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6 sm:mb-8 text-gray-900 bg-gradient-to-r from-gray-900 to-primary-700 bg-clip-text text-transparent"
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                    >
                      Send us a Message
                    </motion.h3>
                    <form onSubmit={handleSubmit} onFocus={handleFormStart} className="space-y-4 sm:space-y-5 w-full">
                      {/* Full Name */}
                      <div className="w-full">
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          Full Name <span className="text-primary-600">*</span>
                        </label>
                        <div className="relative">
                          <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-400"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="w-full">
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          Email Address <span className="text-primary-600">*</span>
                        </label>
                        <div className="relative">
                          <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-400"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="w-full">
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-400"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      {/* Service */}
                      <div className="w-full">
                        <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-400 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%23334155%22%20d%3D%22M6%209L1%204h10z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-right-3 pr-10"
                        >
                          <option value="">Select a service</option>
                          <option value="ghostwriting">Ghostwriting</option>
                          <option value="editing">Editing & Proofreading</option>
                          <option value="publishing">Publishing Services</option>
                          <option value="marketing">Book Marketing</option>
                          <option value="design">Cover Design</option>
                          <option value="audiobook">Audiobook Production</option>
                          <option value="multiple">Multiple Services</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div className="w-full">
                        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          Message <span className="text-primary-600">*</span>
                        </label>
                        <div className="relative">
                          <FiMessageSquare className="absolute left-3 top-3 text-gray-400 text-lg" />
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all resize-none bg-white hover:border-primary-400"
                            placeholder="Tell us about your book project..."
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white px-6 py-4 sm:py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-base sm:text-lg hover:from-primary-700 hover:via-primary-800 hover:to-primary-900 transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed mt-4 relative overflow-hidden group/btn"
                        whileHover={{ scale: isSubmitting ? 1 : 1.03, y: -2 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      >
                        {/* Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                        <span className="relative z-10 flex items-center gap-2">
                          {isSubmitting ? (
                            <>
                              <div className="spinner w-5 h-5"></div>
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              Send Message <FiSend className="text-xl" />
                            </>
                          )}
                        </span>
                      </motion.button>
                    </form>
                  </div>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
