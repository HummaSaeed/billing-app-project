'use client'

import { motion } from 'framer-motion'
import { Search, MapPin, Shield, Users, Star, ArrowRight, Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedZip, setSelectedZip] = useState('')
  const [selectedInsurance, setSelectedInsurance] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.append('q', searchQuery)
    if (selectedState) params.append('state', selectedState)
    if (selectedZip) params.append('zip', selectedZip)
    if (selectedInsurance) params.append('insurance', selectedInsurance)
    window.location.href = `/therapists?${params.toString()}`
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section className="position-relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
      minHeight: '95vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '120px',
      paddingBottom: '100px'
    }}>
      {/* Animated background elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{
        backgroundImage: `
          radial-gradient(circle at 15% 25%, rgba(249, 115, 22, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 85% 75%, rgba(37, 99, 235, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)
        `
      }}></div>

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="position-absolute rounded-circle"
          style={{
            width: `${Math.random() * 6 + 4}px`,
            height: `${Math.random() * 6 + 4}px`,
            background: i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#3b82f6' : '#8b5cf6',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.4
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
      ))}

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="row align-items-center"
        >
          <div className="col-lg-6 text-white mb-5 mb-lg-0">
            <motion.div variants={itemVariants} className="mb-4">
              <span className="badge px-4 py-2 rounded-pill d-inline-flex align-items-center" style={{
                background: 'rgba(249, 115, 22, 0.2)',
                border: '1px solid rgba(249, 115, 22, 0.3)',
                color: '#fb923c'
              }}>
                <Sparkles size={16} className="me-2" />
                Trusted by 500+ Clients
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="display-2 fw-bold mb-4"
              style={{ 
                fontSize: 'clamp(2.75rem, 6vw, 4rem)',
                lineHeight: '1.1',
                letterSpacing: '-0.03em'
              }}
            >
              Find Your Perfect
              <span className="d-block" style={{ 
                background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Therapist Today
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="lead mb-5"
              style={{ 
                fontSize: '1.3rem', 
                opacity: 0.9, 
                lineHeight: '1.8',
                fontWeight: 400,
                maxWidth: '560px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}
            >
              Connect with licensed mental health professionals who accept your insurance. 
              Book your first session and start your journey to better mental health.
            </motion.p>

            {/* Search Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSearch} className="card border-0 p-4" style={{ 
                background: 'rgba(255, 255, 255, 0.98)', 
                borderRadius: '24px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
              }}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small mb-2">Search by Name</label>
                    <div className="position-relative">
                      <Search size={20} className="position-absolute top-50 start-0 translate-middle-y ms-3" style={{ color: '#94a3b8' }} />
                      <input
                        type="text"
                        className="form-control ps-5"
                        placeholder="Therapist name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ borderRadius: '12px', border: '2px solid #e2e8f0' }}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small mb-2">State</label>
                    <div className="position-relative">
                      <MapPin size={20} className="position-absolute top-50 start-0 translate-middle-y ms-3" style={{ color: '#94a3b8' }} />
                      <select
                        className="form-select ps-5"
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        style={{ borderRadius: '12px', border: '2px solid #e2e8f0' }}
                      >
                        <option value="">All States</option>
                        <option value="NY">New York</option>
                        <option value="CA">California</option>
                        <option value="IL">Illinois</option>
                        <option value="TX">Texas</option>
                        <option value="FL">Florida</option>
                        <option value="AZ">Arizona</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small mb-2">Zip Code</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter zip code..."
                      value={selectedZip}
                      onChange={(e) => setSelectedZip(e.target.value)}
                      style={{ borderRadius: '12px', border: '2px solid #e2e8f0' }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small mb-2">Insurance Type</label>
                    <select
                      className="form-select"
                      value={selectedInsurance}
                      onChange={(e) => setSelectedInsurance(e.target.value)}
                      style={{ borderRadius: '12px', border: '2px solid #e2e8f0' }}
                    >
                      <option value="">All Insurance</option>
                      <option value="Blue Cross Blue Shield">Blue Cross Blue Shield</option>
                      <option value="Aetna">Aetna</option>
                      <option value="Cigna">Cigna</option>
                      <option value="UnitedHealthcare">UnitedHealthcare</option>
                      <option value="Humana">Humana</option>
                      <option value="Medicare">Medicare</option>
                      <option value="Medicaid">Medicaid</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary w-100 py-3 fw-semibold d-flex align-items-center justify-content-center">
                      <Search size={20} className="me-2" />
                      Find Therapist
                      <ArrowRight size={20} className="ms-2" />
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              variants={itemVariants}
              className="d-flex flex-wrap gap-4 mt-5"
            >
              {[
                { icon: Users, text: '25+ Licensed Therapists', color: '#3b82f6' },
                { icon: Star, text: '4.9/5 Average Rating', color: '#fbbf24' },
                { icon: Shield, text: 'HIPAA Compliant', color: '#10b981' }
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="d-flex align-items-center">
                    <Icon size={20} className="me-2" style={{ color: item.color }} />
                    <span className="small" style={{ opacity: 0.9 }}>{item.text}</span>
                  </div>
                )
              })}
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="position-relative"
            >
              {/* Main image with decorative elements */}
              <div className="position-relative">
                <motion.img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&h=900&fit=crop&q=90" 
                  alt="Professional therapy" 
                  className="img-fluid rounded-4"
                  style={{
                    border: '6px solid rgba(249, 115, 22, 0.2)',
                    boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)'
                  }}
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Floating stats cards */}
                <motion.div
                  className="position-absolute top-0 start-0 card border-0 p-3"
                  style={{ 
                    background: 'white',
                    borderRadius: '20px',
                    transform: 'translate(-30px, -30px)',
                    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)'
                  }}
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle p-2 me-3" style={{ background: 'rgba(249, 115, 22, 0.1)' }}>
                      <Users size={28} style={{ color: '#f97316' }} />
                    </div>
                    <div>
                      <div className="fw-bold text-dark" style={{ fontSize: '1.25rem' }}>500+</div>
                      <div className="small text-muted">Happy Clients</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="position-absolute bottom-0 end-0 card border-0 p-3"
                  style={{ 
                    background: 'white',
                    borderRadius: '20px',
                    transform: 'translate(30px, 30px)',
                    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)'
                  }}
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle p-2 me-3" style={{ background: 'rgba(251, 191, 36, 0.1)' }}>
                      <Star size={28} style={{ color: '#fbbf24' }} fill="#fbbf24" />
                    </div>
                    <div>
                      <div className="fw-bold text-dark" style={{ fontSize: '1.25rem' }}>4.9/5</div>
                      <div className="small text-muted">Average Rating</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Wave separator */}
      <div className="position-absolute bottom-0 start-0 end-0" style={{ height: '120px' }}>
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
