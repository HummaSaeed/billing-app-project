'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart, Shield, Award } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="position-relative" style={{
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      paddingTop: '80px',
      paddingBottom: '40px',
      marginTop: '100px'
    }}>
      {/* Top decorative line */}
      <div className="position-absolute top-0 start-0 end-0" style={{
        height: '4px',
        background: 'linear-gradient(90deg, #f97316 0%, #fb923c 50%, #f97316 100%)'
      }}></div>

      <div className="container">
        <div className="row g-5 mb-5">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white fw-bold mb-4" style={{ fontSize: '1.75rem' }}>
                Healing Minds
                <span className="d-inline-block ms-2" style={{ color: '#f97316' }}>Therapy</span>
              </h3>
              <p className="text-light mb-4" style={{ 
                lineHeight: '1.8', 
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1rem'
              }}>
                Providing compassionate, professional mental health services to individuals, couples, families, and children. Your journey to better mental health starts here.
              </p>
              
              {/* Trust Badges */}
              <div className="d-flex flex-wrap gap-3 mb-4">
                <div className="d-flex align-items-center text-white-50 small">
                  <Shield size={16} className="me-2" style={{ color: '#f97316' }} />
                  HIPAA Compliant
                </div>
                <div className="d-flex align-items-center text-white-50 small">
                  <Award size={16} className="me-2" style={{ color: '#f97316' }} />
                  Licensed Professionals
                </div>
              </div>

              {/* Social Links */}
              <div className="d-flex gap-3">
                {[
                  { icon: Facebook, href: '#', label: 'Facebook' },
                  { icon: Twitter, href: '#', label: 'Twitter' },
                  { icon: Instagram, href: '#', label: 'Instagram' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' }
                ].map((social, idx) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={idx}
                      href={social.href}
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: '44px',
                        height: '44px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        background: '#f97316',
                        rotate: 5
                      }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.label}
                    >
                      <Icon size={20} />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </div>
          
          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h5 className="text-white fw-bold mb-4" style={{ fontSize: '1.1rem' }}>Quick Links</h5>
              <ul className="list-unstyled">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/therapists', label: 'Find Therapist' },
                  { href: '/services', label: 'Services' },
                  { href: '/locations', label: 'Locations' },
                  { href: '/blog', label: 'Blog' },
                  { href: '/contact', label: 'Contact' }
                ].map((link, idx) => (
                  <li key={idx} className="mb-3">
                    <Link 
                      href={link.href} 
                      className="text-decoration-none d-inline-flex align-items-center"
                      style={{ 
                        color: 'rgba(255, 255, 255, 0.8)',
                        transition: 'all 0.3s ease',
                        fontSize: '0.95rem'
                      }}
                    >
                      <span className="me-2" style={{ color: '#f97316' }}>→</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          {/* Services */}
          <div className="col-lg-3 col-md-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h5 className="text-white fw-bold mb-4" style={{ fontSize: '1.1rem' }}>Our Services</h5>
              <ul className="list-unstyled">
                {[
                  { href: '/services/individual-therapy', label: 'Individual Therapy' },
                  { href: '/services/couples-therapy', label: 'Couples Therapy' },
                  { href: '/services/child-therapy', label: 'Child Therapy' },
                  { href: '/services/trauma-therapy', label: 'Trauma Therapy' },
                  { href: '/services/anxiety-therapy', label: 'Anxiety Therapy' },
                  { href: '/services/medication-management', label: 'Medication Management' }
                ].map((service, idx) => (
                  <li key={idx} className="mb-3">
                    <Link 
                      href={service.href} 
                      className="text-decoration-none d-inline-flex align-items-center"
                      style={{ 
                        color: 'rgba(255, 255, 255, 0.8)',
                        transition: 'all 0.3s ease',
                        fontSize: '0.95rem'
                      }}
                    >
                      <span className="me-2" style={{ color: '#f97316' }}>→</span>
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h5 className="text-white fw-bold mb-4" style={{ fontSize: '1.1rem' }}>Contact Us</h5>
              <ul className="list-unstyled">
                <li className="mb-4 d-flex align-items-start">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(249, 115, 22, 0.2)',
                    flexShrink: 0
                  }}>
                    <Phone size={18} style={{ color: '#f97316' }} />
                  </div>
                  <div>
                    <div className="text-white-50 small mb-1">Phone</div>
                    <a href="tel:+1234567890" className="text-white text-decoration-none fw-semibold">
                      (123) 456-7890
                    </a>
                  </div>
                </li>
                <li className="mb-4 d-flex align-items-start">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(249, 115, 22, 0.2)',
                    flexShrink: 0
                  }}>
                    <Mail size={18} style={{ color: '#f97316' }} />
                  </div>
                  <div>
                    <div className="text-white-50 small mb-1">Email</div>
                    <a href="mailto:info@healingminds.com" className="text-white text-decoration-none fw-semibold">
                      info@healingminds.com
                    </a>
                  </div>
                </li>
                <li className="mb-4 d-flex align-items-start">
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(249, 115, 22, 0.2)',
                    flexShrink: 0
                  }}>
                    <MapPin size={18} style={{ color: '#f97316' }} />
                  </div>
                  <div>
                    <div className="text-white-50 small mb-1">Address</div>
                    <div className="text-white fw-semibold" style={{ lineHeight: '1.6' }}>
                      123 Main Street<br />
                      New York, NY 10001
                    </div>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-top border-secondary pt-4 mt-4" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
              <p className="text-white-50 mb-0" style={{ fontSize: '0.9rem' }}>
                &copy; {currentYear} Healing Minds Therapy. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="d-flex flex-wrap gap-4 justify-content-md-end">
                <Link href="/privacy" className="text-white-50 text-decoration-none" style={{ fontSize: '0.9rem' }}>
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-white-50 text-decoration-none" style={{ fontSize: '0.9rem' }}>
                  Terms of Service
                </Link>
                <Link href="/contact" className="text-white-50 text-decoration-none" style={{ fontSize: '0.9rem' }}>
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
