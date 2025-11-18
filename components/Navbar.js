'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Heart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(!isHomePage)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check scroll position immediately
    const checkScroll = () => {
      setIsScrolled(window.scrollY > 50 || !isHomePage)
    }
    checkScroll()
    window.addEventListener('scroll', checkScroll)
    return () => window.removeEventListener('scroll', checkScroll)
  }, [isHomePage])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/therapists', label: 'Find Therapist' },
    { href: '/services', label: 'Services' },
    { href: '/locations', label: 'Locations' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' }
  ]

  // Determine text color based on scroll state and page
  const textColor = isScrolled || !isHomePage ? '#0f172a' : 'white'
  const subtitleColor = isScrolled || !isHomePage ? '#f97316' : '#fb923c'

  return (
    <motion.nav 
      className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'navbar-scrolled' : ''}`} 
      style={{
        backgroundColor: (isScrolled || !isHomePage) ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        boxShadow: (isScrolled || !isHomePage) ? '0 4px 30px rgba(0,0,0,0.1)' : 'none',
        transition: 'all 0.3s ease',
        padding: '1rem 0',
        backdropFilter: (isScrolled || !isHomePage) ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: (isScrolled || !isHomePage) ? 'blur(10px)' : 'none',
        zIndex: 1000
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" href="/" style={{ textDecoration: 'none' }}>
          <div className="d-flex align-items-center">
            <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{
              width: '45px',
              height: '45px',
              background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
              boxShadow: '0 4px 15px rgba(249, 115, 22, 0.3)'
            }}>
              <Heart size={24} color="white" fill="white" />
            </div>
            <div>
              <div className="fw-bold" style={{ 
                fontSize: '1.5rem',
                color: textColor,
                lineHeight: '1.2',
                transition: 'color 0.3s ease'
              }}>
                Healing Minds
              </div>
              <div className="small" style={{ 
                color: subtitleColor,
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.5px',
                transition: 'color 0.3s ease'
              }}>
                Therapy Clinic
              </div>
            </div>
          </div>
        </Link>
        
        <motion.button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{ 
            padding: '8px',
            color: textColor,
            transition: 'color 0.3s ease'
          }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="collapse navbar-collapse"
            >
              <ul className="navbar-nav ms-auto align-items-center mt-3 mt-lg-0">
                {navLinks.map((link, index) => (
                  <motion.li 
                    key={link.href}
                    className="nav-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link 
                      className="nav-link fw-semibold px-3 py-2" 
                      href={link.href} 
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ 
                        color: textColor,
                        transition: 'all 0.3s ease',
                        borderRadius: '8px',
                        margin: '2px 0'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#f97316'
                        e.target.style.background = (isScrolled || !isHomePage) ? 'rgba(249, 115, 22, 0.1)' : 'rgba(255, 255, 255, 0.1)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = textColor
                        e.target.style.background = 'transparent'
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li 
                  className="nav-item ms-3 mt-3 mt-lg-0"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <Link 
                    href="/contact" 
                    className="btn btn-primary" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ borderRadius: '12px' }}
                  >
                    <Phone size={18} className="me-2" />
                    Book Appointment
                  </Link>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="collapse navbar-collapse d-none d-lg-flex">
          <ul className="navbar-nav ms-auto align-items-center">
            {navLinks.map((link) => (
              <li key={link.href} className="nav-item">
                <Link 
                  className="nav-link fw-semibold px-3 py-2 position-relative" 
                  href={link.href}
                  style={{ 
                    color: textColor,
                    transition: 'all 0.3s ease',
                    borderRadius: '8px',
                    margin: '0 4px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#f97316'
                    e.target.style.background = (isScrolled || !isHomePage) ? 'rgba(249, 115, 22, 0.1)' : 'rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = textColor
                    e.target.style.background = 'transparent'
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-3">
              <Link href="/contact" className="btn btn-primary" style={{ borderRadius: '12px' }}>
                <Phone size={18} className="me-2" />
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  )
}
