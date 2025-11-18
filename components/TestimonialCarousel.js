'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

export default function TestimonialCarousel({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0
    })
  }

  return (
    <div className="position-relative">
      <AnimatePresence mode="wait" custom={1}>
        <motion.div
          key={currentIndex}
          custom={1}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="card p-4 p-md-5 border-0 shadow-lg"
          style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
            borderRadius: '24px'
          }}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="mb-4"
            >
              <Quote size={40} className="text-primary opacity-25" />
            </motion.div>

            <div className="mb-4">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                >
                  <Star size={28} fill="#ffc107" color="#ffc107" className="me-1" />
                </motion.span>
              ))}
            </div>

            <motion.p 
              className="lead fst-italic mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ fontSize: '1.3rem', lineHeight: '1.8', color: '#334155' }}
            >
              &quot;{testimonials[currentIndex].quote}&quot;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <img 
                src={testimonials[currentIndex].image || `https://ui-avatars.com/api/?name=${testimonials[currentIndex].name}&size=100&background=667eea&color=fff&bold=true`}
                alt={testimonials[currentIndex].name}
                className="rounded-circle mb-3 border border-3 border-primary"
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  objectFit: 'cover',
                  boxShadow: '0 10px 30px rgba(99, 102, 241, 0.2)'
                }}
              />
              <h6 className="fw-bold mb-1" style={{ fontSize: '1.2rem' }}>{testimonials[currentIndex].name}</h6>
              <p className="text-muted mb-0">{testimonials[currentIndex].role}</p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <motion.button 
        className="btn btn-light position-absolute top-50 start-0 translate-middle-y rounded-circle shadow-lg border-0"
        onClick={prev}
        style={{ left: '-20px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Previous testimonial"
      >
        <ChevronLeft size={28} />
      </motion.button>
      
      <motion.button 
        className="btn btn-light position-absolute top-50 end-0 translate-middle-y rounded-circle shadow-lg border-0"
        onClick={next}
        style={{ right: '-20px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Next testimonial"
      >
        <ChevronRight size={28} />
      </motion.button>
      
      <div className="d-flex justify-content-center gap-2 mt-4">
        {testimonials.map((_, idx) => (
          <motion.button
            key={idx}
            className={`btn rounded-circle border-0 ${idx === currentIndex ? 'bg-primary' : 'bg-secondary'}`}
            style={{ width: '12px', height: '12px', padding: 0 }}
            onClick={() => setCurrentIndex(idx)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
