'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <AnimatedSection direction="up" delay={0}>
            <div>
              <motion.div
                className="mb-4 h-20 w-auto"
                whileHover={{ scale: 1.05 }}
              >
                <Image
                  src="/white.png"
                  alt="Premium Author Service - Professional Ghostwriting Services Logo"
                  width={250}
                  height={100}
                  className="h-full w-auto object-contain"
                  unoptimized
                />
              </motion.div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Professional ghostwriting services to transform your ideas into bestsellers.
              </p>
              <div className="space-y-3 text-sm text-gray-400">
                <motion.div
                  className="flex items-center gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <FiMail className="text-primary-400" />
                  <span>info@premiumauthorservice.com</span>
                </motion.div>
                <motion.div
                  className="flex items-center gap-2"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <FiPhone className="text-primary-400" />
                  <span>+1 (555) 123-4567</span>
                </motion.div>
              </div>
            </div>
          </AnimatedSection>

          {/* Services */}
          <AnimatedSection direction="up" delay={0.1}>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                {[
                  { name: 'Ghostwriting', href: '/services#ghostwriting' },
                  { name: 'Editing', href: '/services#editing' },
                  { name: 'Publishing', href: '/services#publishing' },
                  { name: 'Marketing', href: '/services#marketing' },
                ].map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      className="hover:text-white transition-colors inline-block hover:translate-x-1 transform duration-300"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection direction="up" delay={0.2}>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                {[
                  { name: 'About Us', href: '/about' },
                  { name: 'Contact', href: '/contact' },
                  { name: 'All Services', href: '/services' },
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors inline-block hover:translate-x-1 transform duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Contact CTA */}
          <AnimatedSection direction="up" delay={0.3}>
            <div>
              <h4 className="text-lg font-semibold mb-4">Get Started</h4>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Ready to turn your idea into a bestseller? Contact us today for a free consultation.
              </p>
              <Link href="/contact">
                <motion.div
                  className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 font-bold shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: '0 15px 35px rgba(20, 184, 166, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Free Consultation
                </motion.div>
              </Link>
            </div>
          </AnimatedSection>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>&copy; {new Date().getFullYear()} PremiumAuthorService. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
