'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service, index }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <motion.div 
      className="col-lg-4 col-md-6 mb-4"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.div 
        className="card h-100 border-0"
        whileHover={{ y: -12, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          borderRadius: '24px'
        }}
      >
        <div className="position-relative" style={{ height: '260px', overflow: 'hidden' }}>
          <motion.img 
            src={service.image || 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop&q=90'} 
            alt={service.title}
            className="card-img-top w-100 h-100"
            style={{ objectFit: 'cover' }}
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <div className="position-absolute top-0 start-0 w-100 h-100" style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%)'
          }}></div>
          <motion.div
            className="position-absolute top-4 start-4"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
            style={{ 
              fontSize: '3rem',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
            }}
          >
            {service.icon}
          </motion.div>
          <div className="position-absolute bottom-4 start-4 end-4">
            <h5 className="text-white fw-bold mb-0" style={{ 
              fontSize: '1.5rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}>
              {service.title}
            </h5>
          </div>
        </div>
        <div className="card-body p-4">
          <p className="card-text text-muted mb-4" style={{ lineHeight: '1.8', minHeight: '72px' }}>
            {service.description}
          </p>
          <motion.div whileHover={{ x: 5 }}>
            <Link 
              href={`/services/${service.slug}`} 
              className="btn btn-outline-primary d-inline-flex align-items-center"
              style={{ borderRadius: '12px' }}
            >
              Learn More 
              <ArrowRight size={18} className="ms-2" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
