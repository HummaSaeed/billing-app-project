'use client'

import { useState } from 'react'
import { Send, Loader, CheckCircle, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="row g-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="col-md-6">
        <label htmlFor="name" className="form-label fw-semibold">Name *</label>
        <motion.input
          type="text"
          className="form-control form-control-lg"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: '#6366f1' }}
          style={{ borderRadius: '12px', border: '2px solid #e5e7eb', padding: '12px 16px' }}
          placeholder="Your full name"
        />
      </div>
      <div className="col-md-6">
        <label htmlFor="email" className="form-label fw-semibold">Email *</label>
        <motion.input
          type="email"
          className="form-control form-control-lg"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: '#6366f1' }}
          style={{ borderRadius: '12px', border: '2px solid #e5e7eb', padding: '12px 16px' }}
          placeholder="your.email@example.com"
        />
      </div>
      <div className="col-md-6">
        <label htmlFor="phone" className="form-label fw-semibold">Phone</label>
        <motion.input
          type="tel"
          className="form-control form-control-lg"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: '#6366f1' }}
          style={{ borderRadius: '12px', border: '2px solid #e5e7eb', padding: '12px 16px' }}
          placeholder="(123) 456-7890"
        />
      </div>
      <div className="col-md-6">
        <label htmlFor="service" className="form-label fw-semibold">Service Interested In</label>
        <motion.select
          className="form-select form-select-lg"
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: '#6366f1' }}
          style={{ borderRadius: '12px', border: '2px solid #e5e7eb', padding: '12px 16px' }}
        >
          <option value="">Select a service</option>
          <option value="individual-therapy">Individual Therapy</option>
          <option value="couples-therapy">Couples Therapy</option>
          <option value="child-therapy">Child Therapy</option>
          <option value="trauma-therapy">Trauma Therapy</option>
          <option value="medication-management">Medication Management</option>
        </motion.select>
      </div>
      <div className="col-12">
        <label htmlFor="message" className="form-label fw-semibold">Message *</label>
        <motion.textarea
          className="form-control form-control-lg"
          id="message"
          name="message"
          rows="5"
          required
          value={formData.message}
          onChange={handleChange}
          whileFocus={{ scale: 1.01, borderColor: '#6366f1' }}
          style={{ borderRadius: '12px', border: '2px solid #e5e7eb', padding: '12px 16px', resize: 'vertical' }}
          placeholder="Tell us how we can help you..."
        ></motion.textarea>
      </div>
      
      <AnimatePresence>
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="alert alert-success d-flex align-items-center"
            style={{ borderRadius: '12px' }}
          >
            <CheckCircle size={20} className="me-2" />
            Thank you! Your message has been sent. We&apos;ll get back to you soon.
          </motion.div>
        )}
        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="alert alert-danger d-flex align-items-center"
            style={{ borderRadius: '12px' }}
          >
            <AlertCircle size={20} className="me-2" />
            Something went wrong. Please try again or call us directly.
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="col-12">
        <motion.button 
          type="submit" 
          className="btn btn-primary btn-lg w-100 px-5 py-3"
          disabled={isSubmitting}
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          style={{ borderRadius: '12px' }}
        >
          {isSubmitting ? (
            <>
              <Loader size={20} className="me-2 spinner-border spinner-border-sm" />
              Sending...
            </>
          ) : (
            <>
              <Send size={20} className="me-2" />
              Send Message
            </>
          )}
        </motion.button>
      </div>
    </motion.form>
  )
}
