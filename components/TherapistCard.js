'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Star, MapPin, CreditCard, ArrowRight } from 'lucide-react'

export default function TherapistCard({ therapist, index }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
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
      viewport={{ once: true, margin: "-50px" }}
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
        <div className="card-body p-4 text-center">
          <motion.div 
            className="mb-4 position-relative d-inline-block"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="position-relative d-inline-block">
              <img 
                src={therapist.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&size=200&background=f97316&color=fff&bold=true&font-size=0.5`}
                alt={therapist.name}
                className="rounded-circle"
                style={{ 
                  width: '180px', 
                  height: '180px', 
                  objectFit: 'cover',
                  border: '5px solid #f97316',
                  boxShadow: '0 10px 30px rgba(249, 115, 22, 0.2)'
                }}
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&size=200&background=f97316&color=fff&bold=true&font-size=0.5`
                }}
              />
              <div className="position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center" style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                border: '4px solid white',
                boxShadow: '0 4px 15px rgba(249, 115, 22, 0.3)'
              }}>
                <Star size={20} fill="white" color="white" />
              </div>
            </div>
          </motion.div>
          
          <h5 className="fw-bold mb-2" style={{ fontSize: '1.4rem', color: '#0f172a' }}>{therapist.name}</h5>
          <p className="text-muted mb-3 small fw-semibold">{therapist.title}</p>
          
          <div className="d-flex justify-content-center align-items-center mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />
            ))}
            <span className="ms-2 text-muted small fw-semibold">({therapist.reviews})</span>
          </div>
          
          <div className="mb-4">
            <p className="text-muted small mb-2 d-flex align-items-center justify-content-center">
              <MapPin size={14} className="me-1" style={{ color: '#f97316' }} />
              {therapist.location} • {therapist.zipCode}
            </p>
            <p className="text-muted small mb-0 d-flex align-items-center justify-content-center">
              <CreditCard size={14} className="me-1" style={{ color: '#f97316' }} />
              Accepts {therapist.insurance.length} insurance{therapist.insurance.length !== 1 ? ' plans' : ' plan'}
            </p>
          </div>
          
          <p className="card-text text-muted small mb-4" style={{ lineHeight: '1.7', minHeight: '60px' }}>
            {therapist.bio.substring(0, 100)}...
          </p>
          
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {therapist.specialties.slice(0, 3).map((specialty, idx) => (
              <span 
                key={idx} 
                className="badge px-3 py-2"
                style={{ 
                  fontSize: '0.8rem', 
                  borderRadius: '12px', 
                  fontWeight: 500,
                  background: 'rgba(249, 115, 22, 0.1)',
                  color: '#f97316',
                  border: '1px solid rgba(249, 115, 22, 0.2)'
                }}
              >
                {specialty}
              </span>
            ))}
          </div>
          
          <Link 
            href={`/therapists/${therapist.slug}`} 
            className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
            style={{ borderRadius: '12px' }}
          >
            View Profile
            <ArrowRight size={18} className="ms-2" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}
