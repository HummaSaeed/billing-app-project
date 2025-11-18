'use client'

import Link from 'next/link'
import { blogPosts } from '@/data/blog'
import { Calendar, Clock, User, Search } from 'lucide-react'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const categories = ['All Categories', ...new Set(blogPosts.map(post => post.category))]

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = !selectedCategory || selectedCategory === 'All Categories' || post.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="section-title">Mental Health Blog</h1>
            <p className="section-subtitle">
              Insights, tips, and resources for your mental health journey
            </p>
          </div>

          {/* Search and Filter */}
          <div className="row mb-5">
            <div className="col-lg-8 mx-auto">
              <div className="card border-0 shadow-lg p-4" style={{ borderRadius: '20px' }}>
                <div className="row g-3">
                  <div className="col-md-8">
                    <div className="position-relative">
                      <Search size={20} className="position-absolute top-50 start-0 translate-middle-y ms-3" style={{ color: '#94a3b8' }} />
                      <input
                        type="text"
                        className="form-control ps-5"
                        placeholder="Search articles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <select
                      className="form-select"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Posts */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-5">
              <Search size={64} className="text-muted opacity-50 mb-4" />
              <h4 className="fw-bold mb-3">No articles found</h4>
              <p className="text-muted">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={index}
                  className="col-lg-4 col-md-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="card h-100 border-0" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                    <div className="position-relative" style={{ height: '220px', overflow: 'hidden' }}>
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="card-img-top w-100 h-100"
                        style={{ objectFit: 'cover' }}
                      />
                      <div className="position-absolute top-3 start-3">
                        <span className="badge bg-primary px-3 py-2">{post.category}</span>
                      </div>
                    </div>
                    <div className="card-body p-4">
                      <h5 className="card-title fw-bold mb-3" style={{ fontSize: '1.3rem', lineHeight: '1.3' }}>
                        <Link href={`/blog/${post.slug}`} className="text-decoration-none text-dark">
                          {post.title}
                        </Link>
                      </h5>
                      <p className="card-text text-muted mb-4" style={{ lineHeight: '1.7' }}>{post.excerpt}</p>
                      <div className="d-flex align-items-center text-muted small mb-3">
                        <User size={14} className="me-2" />
                        <span className="me-3">{post.author}</span>
                        <Calendar size={14} className="me-2" />
                        <span className="me-3">{new Date(post.date).toLocaleDateString()}</span>
                        <Clock size={14} className="me-2" />
                        <span>{post.readTime}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className="btn btn-outline-primary">
                        Read More →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
