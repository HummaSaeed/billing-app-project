'use client'

import ContactForm from '@/components/ContactForm'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '(123) 456-7890',
      link: 'tel:+1234567890',
      color: '#f97316'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@healingminds.com',
      link: 'mailto:info@healingminds.com',
      color: '#2563eb'
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Main Street, New York, NY 10001',
      link: '#',
      color: '#10b981'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: 'Mon-Fri: 9AM-7PM, Sat: 10AM-2PM',
      link: '#',
      color: '#8b5cf6'
    }
  ]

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
            <h1 className="display-4 fw-bold mb-4">Get In Touch</h1>
            <p className="lead mb-0" style={{ fontSize: '1.3rem', opacity: 0.95 }}>
              We&apos;re here to help you on your mental health journey. Reach out to us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="row g-4 mb-5">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  className="col-lg-3 col-md-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="card h-100 border-0 text-center p-4"
                    whileHover={{ y: -8, scale: 1.02 }}
                    style={{
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                      borderRadius: '20px'
                    }}
                  >
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{
                      width: '70px',
                      height: '70px',
                      background: `${info.color}15`
                    }}>
                      <Icon size={32} style={{ color: info.color }} />
                    </div>
                    <h5 className="fw-bold mb-2">{info.title}</h5>
                    {info.link !== '#' ? (
                      <a 
                        href={info.link} 
                        className="text-decoration-none text-muted"
                        style={{ transition: 'color 0.3s ease' }}
                        onMouseEnter={(e) => e.target.style.color = info.color}
                        onMouseLeave={(e) => e.target.style.color = '#64748b'}
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-muted mb-0">{info.content}</p>
                    )}
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8 mb-4 mb-lg-0">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card border-0"
                style={{
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px'
                }}
              >
                <div className="card-body p-4 p-md-5">
                  <div className="d-flex align-items-center mb-4">
                    <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(249, 115, 22, 0.1)'
                    }}>
                      <MessageCircle size={24} style={{ color: '#f97316' }} />
                    </div>
                    <div>
                      <h3 className="fw-bold mb-0">Send Us a Message</h3>
                      <p className="text-muted small mb-0">Fill out the form below and we&apos;ll get back to you</p>
                    </div>
                  </div>
                  <ContactForm />
                </div>
              </motion.div>
            </div>

            {/* Additional Info */}
            <div className="col-lg-4">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card border-0 mb-4"
                style={{
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px',
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                  color: 'white'
                }}
              >
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-4 text-white">Why Contact Us?</h4>
                  <ul className="list-unstyled">
                    {[
                      'Schedule your first appointment',
                      'Ask questions about our services',
                      'Learn about insurance coverage',
                      'Get matched with the right therapist'
                    ].map((item, idx) => (
                      <li key={idx} className="mb-3 d-flex align-items-start">
                        <Send size={18} className="me-2 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="card border-0"
                style={{
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  borderRadius: '24px'
                }}
              >
                <div className="card-body p-4">
                  <div className="d-flex align-items-start mb-3">
                    <AlertCircle size={24} className="me-3" style={{ color: '#f97316' }} />
                    <div>
                      <h5 className="fw-bold mb-3">Emergency Resources</h5>
                      <p className="small text-muted mb-3">
                        If you&apos;re experiencing a mental health emergency, please call:
                      </p>
                      <div className="mb-3">
                        <strong className="d-block mb-1">988 Suicide & Crisis Lifeline</strong>
                        <a href="tel:988" className="text-decoration-none" style={{ color: '#f97316' }}>
                          988
                        </a>
                      </div>
                      <div>
                        <strong className="d-block mb-1">National Crisis Text Line</strong>
                        <a href="sms:741741" className="text-decoration-none" style={{ color: '#f97316' }}>
                          Text HOME to 741741
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
