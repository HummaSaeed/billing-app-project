'use client'

import { locations } from '@/data/locations'
import { therapists } from '@/data/therapists'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, User, Calendar, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LocationPage({ params }) {
  const location = locations.find(l => l.city === params.city)

  if (!location) {
    notFound()
  }

  const locationTherapists = therapists.filter(t => 
    location.therapists.includes(t.slug)
  )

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
            <h1 className="display-4 fw-bold mb-4">{location.name}</h1>
            <p className="lead mb-0" style={{ fontSize: '1.3rem', opacity: 0.95 }}>
              {location.address}, {location.cityState}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mb-4">
              {/* Location Details Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card border-0 mb-4"
                style={{
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px'
                }}
              >
                <div className="card-body p-4 p-md-5">
                  <h3 className="fw-bold mb-4" style={{ fontSize: '1.75rem' }}>Location Details</h3>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                          width: '50px',
                          height: '50px',
                          background: 'rgba(249, 115, 22, 0.1)',
                          flexShrink: 0
                        }}>
                          <MapPin size={24} style={{ color: '#f97316' }} />
                        </div>
                        <div>
                          <h6 className="fw-bold mb-2">Address</h6>
                          <p className="text-muted mb-0">
                            {location.address}<br />
                            {location.cityState}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                          width: '50px',
                          height: '50px',
                          background: 'rgba(249, 115, 22, 0.1)',
                          flexShrink: 0
                        }}>
                          <Phone size={24} style={{ color: '#f97316' }} />
                        </div>
                        <div>
                          <h6 className="fw-bold mb-2">Phone</h6>
                          <a href={`tel:${location.phone}`} className="text-decoration-none" style={{ color: '#f97316', fontWeight: 600 }}>
                            {location.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                          width: '50px',
                          height: '50px',
                          background: 'rgba(249, 115, 22, 0.1)',
                          flexShrink: 0
                        }}>
                          <Mail size={24} style={{ color: '#f97316' }} />
                        </div>
                        <div>
                          <h6 className="fw-bold mb-2">Email</h6>
                          <a href={`mailto:${location.email}`} className="text-decoration-none" style={{ color: '#f97316', fontWeight: 600 }}>
                            {location.email}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                          width: '50px',
                          height: '50px',
                          background: 'rgba(249, 115, 22, 0.1)',
                          flexShrink: 0
                        }}>
                          <Clock size={24} style={{ color: '#f97316' }} />
                        </div>
                        <div>
                          <h6 className="fw-bold mb-2">Office Hours</h6>
                          <div className="text-muted small">
                            Mon-Thu: {location.hours.monday}<br />
                            Fri: {location.hours.friday}<br />
                            Sat: {location.hours.saturday}<br />
                            Sun: {location.hours.sunday}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Office Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="card border-0 mb-4"
                style={{
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px'
                }}
              >
                <div className="card-body p-4 p-md-5">
                  <h3 className="fw-bold mb-4" style={{ fontSize: '1.75rem' }}>Office Hours</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless">
                      <tbody>
                        <tr className="border-bottom">
                          <td className="fw-bold py-3">Monday - Thursday</td>
                          <td className="text-muted py-3">{location.hours.monday}</td>
                        </tr>
                        <tr className="border-bottom">
                          <td className="fw-bold py-3">Friday</td>
                          <td className="text-muted py-3">{location.hours.friday}</td>
                        </tr>
                        <tr className="border-bottom">
                          <td className="fw-bold py-3">Saturday</td>
                          <td className="text-muted py-3">{location.hours.saturday}</td>
                        </tr>
                        <tr>
                          <td className="fw-bold py-3">Sunday</td>
                          <td className="text-muted py-3">{location.hours.sunday}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>

              {/* Therapists Card */}
              {locationTherapists.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="card border-0"
                  style={{
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                    borderRadius: '24px'
                  }}
                >
                  <div className="card-body p-4 p-md-5">
                    <h3 className="fw-bold mb-4" style={{ fontSize: '1.75rem' }}>Therapists at This Location</h3>
                    <div className="row g-4">
                      {locationTherapists.map((therapist, idx) => (
                        <div key={idx} className="col-md-6">
                          <Link 
                            href={`/therapists/${therapist.slug}`}
                            className="text-decoration-none"
                          >
                            <motion.div
                              className="d-flex align-items-center p-3 rounded-3"
                              style={{
                                background: 'rgba(249, 115, 22, 0.05)',
                                transition: 'all 0.3s ease',
                                border: '2px solid transparent'
                              }}
                              whileHover={{
                                background: 'rgba(249, 115, 22, 0.1)',
                                borderColor: '#f97316',
                                scale: 1.02
                              }}
                            >
                              <img 
                                src={therapist.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&size=80&background=f97316&color=fff&bold=true`}
                                alt={therapist.name}
                                className="rounded-circle me-3"
                                style={{ 
                                  width: '80px', 
                                  height: '80px', 
                                  objectFit: 'cover',
                                  border: '3px solid #f97316'
                                }}
                                onError={(e) => {
                                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&size=80&background=f97316&color=fff&bold=true`
                                }}
                              />
                              <div>
                                <h6 className="fw-bold mb-1 text-dark">{therapist.name}</h6>
                                <small className="text-muted d-block">{therapist.title}</small>
                              </div>
                            </motion.div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card border-0 sticky-top"
                style={{
                  top: '120px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px'
                }}
              >
                <div className="card-body p-4">
                  <div className="text-center mb-4">
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{
                      width: '70px',
                      height: '70px',
                      background: 'rgba(249, 115, 22, 0.1)'
                    }}>
                      <Calendar size={32} style={{ color: '#f97316' }} />
                    </div>
                    <h4 className="fw-bold mb-2">Book an Appointment</h4>
                    <p className="text-muted mb-0">Ready to get started? Book an appointment at this location.</p>
                  </div>
                  <Link 
                    href="/contact" 
                    className="btn btn-primary w-100 mb-3 d-flex align-items-center justify-content-center"
                    style={{ borderRadius: '12px' }}
                  >
                    <Calendar size={18} className="me-2" />
                    Book Appointment
                  </Link>
                  <Link 
                    href="/therapists" 
                    className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center"
                    style={{ borderRadius: '12px' }}
                  >
                    View All Therapists
                    <ArrowRight size={18} className="ms-2" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
