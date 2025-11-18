'use client'

import HeroSection from '@/components/HeroSection'
import ServiceCard from '@/components/ServiceCard'
import TherapistCard from '@/components/TherapistCard'
import TestimonialCarousel from '@/components/TestimonialCarousel'
import FAQAccordion from '@/components/FAQAccordion'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { services } from '@/data/services'
import { therapists } from '@/data/therapists'
import { testimonials } from '@/data/testimonials'
import { faqs } from '@/data/faqs'
import { Target, Heart, Shield, Calendar, Globe, CheckCircle } from 'lucide-react'

export default function Home() {
  const features = [
    { icon: Target, title: 'Expert Therapists', desc: 'Licensed professionals with years of experience', color: '#f97316' },
    { icon: Heart, title: 'Compassionate Care', desc: 'A warm, welcoming environment for healing', color: '#10b981' },
    { icon: Shield, title: 'Confidential & Safe', desc: 'HIPAA-compliant practices ensuring privacy', color: '#2563eb' },
    { icon: Calendar, title: 'Flexible Scheduling', desc: 'Appointments that fit your lifestyle', color: '#f97316' },
    { icon: Globe, title: 'Multiple Locations', desc: 'Convenient locations across the country', color: '#8b5cf6' },
    { icon: CheckCircle, title: 'Insurance Accepted', desc: 'We accept most major insurance plans', color: '#f97316' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <>
      <HeroSection />
      
      {/* Why Choose Us Section */}
      <section className="section-padding position-relative" style={{
        background: 'linear-gradient(to bottom, #ffffff 0%, #f8fafc 100%)'
      }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring" }}
              className="badge px-4 py-2 rounded-pill mb-3 d-inline-flex align-items-center"
              style={{
                background: 'rgba(249, 115, 22, 0.1)',
                color: '#f97316',
                fontSize: '0.9rem',
                fontWeight: 600
              }}
            >
              Why Choose Us
            </motion.span>
            <h2 className="section-title mb-3">
              Why Choose <span style={{ color: '#f97316' }}>Healing Minds</span>?
            </h2>
            <p className="section-subtitle mb-0">
              We&apos;re committed to providing compassionate, evidence-based mental health care that empowers you on your journey to wellness
            </p>
          </motion.div>
          <motion.div 
            className="row g-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div 
                  key={index}
                  className="col-lg-4 col-md-6"
                  variants={itemVariants}
                >
                  <motion.div 
                    className="card h-100 text-center p-5 border-0 position-relative"
                    whileHover={{ y: -12, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ 
                      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                      borderRadius: '24px',
                      background: 'white',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Decorative corner */}
                    <div className="position-absolute top-0 end-0" style={{
                      width: '100px',
                      height: '100px',
                      background: `linear-gradient(135deg, ${feature.color}15 0%, transparent 70%)`,
                      borderRadius: '0 24px 0 100px'
                    }}></div>
                    
                    <motion.div
                      className="mb-4 d-inline-flex align-items-center justify-content-center rounded-circle position-relative"
                      style={{
                        width: '90px',
                        height: '90px',
                        background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}dd 100%)`,
                        boxShadow: `0 10px 30px ${feature.color}40`
                      }}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={40} color="white" />
                    </motion.div>
                    <h5 className="fw-bold mb-3" style={{ fontSize: '1.4rem', color: '#0f172a' }}>
                      {feature.title}
                    </h5>
                    <p className="text-muted mb-0" style={{ lineHeight: '1.8', fontSize: '1rem' }}>
                      {feature.desc}
                    </p>
                  </motion.div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive mental health services tailored to your needs
            </p>
          </motion.div>
          <div className="row">
            {services.slice(0, 6).map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/services" className="btn btn-outline-primary btn-lg px-5">
              View All Services →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Therapists Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title">Meet Our Therapists</h2>
            <p className="section-subtitle">
              Experienced professionals dedicated to your mental health journey
            </p>
          </motion.div>
          <div className="row">
            {therapists.slice(0, 3).map((therapist, index) => (
              <TherapistCard key={index} therapist={therapist} index={index} />
            ))}
          </div>
          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/therapists" className="btn btn-outline-primary btn-lg px-5">
              View All Therapists →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">
              Real stories from people who found healing with us
            </p>
          </motion.div>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <TestimonialCarousel testimonials={testimonials} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Common questions about our services and process
            </p>
          </motion.div>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding text-white position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)'
      }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
        }}></div>
        <motion.div 
          className="container text-center position-relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="display-4 fw-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Ready to Start Your Journey?
          </motion.h2>
          <motion.p 
            className="lead mb-5"
            style={{ fontSize: '1.25rem', opacity: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.95, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Book your appointment today and take the first step towards better mental health
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/contact" className="btn btn-light btn-lg px-5 py-3 shadow-lg">
              Book Your Appointment Now →
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
