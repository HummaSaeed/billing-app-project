'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, CheckCircle } from 'lucide-react'

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="accordion" id="faqAccordion">
      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          className="mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <motion.div
            className="card border-0"
            style={{ 
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              borderRadius: '20px',
              overflow: 'hidden'
            }}
            whileHover={{ scale: 1.01 }}
          >
            <motion.button
              className="w-100 text-start p-4 d-flex align-items-center justify-content-between border-0"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              style={{ 
                background: openIndex === index 
                  ? 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)' 
                  : 'white',
                color: openIndex === index ? 'white' : '#0f172a',
                fontWeight: '600',
                fontSize: '1.05rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              whileHover={{ 
                background: openIndex === index 
                  ? 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)' 
                  : 'rgba(249, 115, 22, 0.05)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="d-flex align-items-center" style={{ flex: 1 }}>
                <div className="me-3">
                  {openIndex === index ? (
                    <CheckCircle size={24} />
                  ) : (
                    <HelpCircle size={24} style={{ color: '#f97316' }} />
                  )}
                </div>
                <span style={{ flex: 1 }}>{faq.question}</span>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="ms-3"
              >
                <ChevronDown size={24} />
              </motion.div>
            </motion.button>
            
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ overflow: 'hidden' }}
                >
                  <motion.div 
                    className="p-4"
                    style={{ 
                      background: 'rgba(249, 115, 22, 0.03)',
                      lineHeight: '1.8',
                      fontSize: '1rem',
                      color: '#64748b',
                      borderTop: '1px solid rgba(249, 115, 22, 0.1)'
                    }}
                    initial={{ y: -10 }}
                    animate={{ y: 0 }}
                  >
                    {faq.answer}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
