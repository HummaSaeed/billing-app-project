'use client'

import Link from 'next/link'
import { Calendar, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function StickyBookButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0, rotate: 180 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="position-fixed bottom-0 end-0 m-4"
        style={{ zIndex: 1000 }}
      >
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-0 shadow-lg p-3 mb-3"
            style={{
              background: 'white',
              borderRadius: '20px',
              minWidth: '250px'
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Book Appointment</h6>
              <button
                className="btn btn-sm btn-link p-0 border-0"
                onClick={() => setIsExpanded(false)}
                style={{ minWidth: 'auto' }}
              >
                <X size={20} />
              </button>
            </div>
            <Link href="/contact" className="btn btn-primary w-100">
              Schedule Now
            </Link>
          </motion.div>
        )}
        
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <Link 
            href="/contact" 
            className="btn btn-primary btn-lg rounded-circle shadow-lg border-0 d-flex align-items-center justify-content-center"
            onClick={(e) => {
              if (window.innerWidth > 768) {
                e.preventDefault()
                setIsExpanded(!isExpanded)
              }
            }}
            style={{
              width: '70px',
              height: '70px',
              background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
              boxShadow: '0 10px 40px rgba(249, 115, 22, 0.4)'
            }}
            aria-label="Book Appointment"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Calendar size={28} color="white" />
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
