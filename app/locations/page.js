'use client'

import Link from 'next/link'
import { locations } from '@/data/locations'
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LocationsPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Hero Section */}
      <section className="position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
        padding: '80px 0 60px'
      }}>
        <div className="container text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="display-4 fw-bold mb-4">Our Locations</h1>
            <p className="lead mb-0" style={{ fontSize: '1.3rem', opacity: 0.95 }}>
              Find a Healing Minds Therapy office near you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="row g-4">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                className="col-lg-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="card h-100 border-0"
                  whileHover={{ y: -8, scale: 1.02 }}
                  style={{
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    borderRadius: '24px'
                  }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start mb-4">
                      <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                        width: '60px',
                        height: '60px',
                        background: 'rgba(249, 115, 22, 0.1)',
                        flexShrink: 0
                      }}>
                        <MapPin size={28} style={{ color: '#f97316' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 className="fw-bold mb-2" style={{ fontSize: '1.5rem' }}>{location.name}</h3>
                        <p className="text-muted mb-0 small">{location.cityState}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="d-flex align-items-start mb-3">
                        <MapPin size={18} className="me-3 mt-1" style={{ color: '#f97316', flexShrink: 0 }} />
                        <div>
                          <div className="fw-semibold small mb-1">Address</div>
                          <div className="text-muted small">{location.address}<br />{location.cityState}</div>
                        </div>
                      </div>
                      <div className="d-flex align-items-start mb-3">
                        <Phone size={18} className="me-3 mt-1" style={{ color: '#f97316', flexShrink: 0 }} />
                        <div>
                          <div className="fw-semibold small mb-1">Phone</div>
                          <a href={`tel:${location.phone}`} className="text-decoration-none" style={{ color: '#f97316' }}>
                            {location.phone}
                          </a>
                        </div>
                      </div>
                      <div className="d-flex align-items-start mb-3">
                        <Mail size={18} className="me-3 mt-1" style={{ color: '#f97316', flexShrink: 0 }} />
                        <div>
                          <div className="fw-semibold small mb-1">Email</div>
                          <a href={`mailto:${location.email}`} className="text-decoration-none" style={{ color: '#f97316' }}>
                            {location.email}
                          </a>
                        </div>
                      </div>
                      <div className="d-flex align-items-start">
                        <Clock size={18} className="me-3 mt-1" style={{ color: '#f97316', flexShrink: 0 }} />
                        <div>
                          <div className="fw-semibold small mb-1">Hours</div>
                          <div className="text-muted small">
                            Mon-Thu: {location.hours.monday}<br />
                            Fri: {location.hours.friday}<br />
                            Sat: {location.hours.saturday}<br />
                            Sun: {location.hours.sunday}
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link 
                      href={`/locations/${location.city}`} 
                      className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
                      style={{ borderRadius: '12px' }}
                    >
                      View Details
                      <ArrowRight size={18} className="ms-2" />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
