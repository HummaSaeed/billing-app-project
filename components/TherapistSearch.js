'use client'

import TherapistCard from '@/components/TherapistCard'
import { therapists, states, insuranceTypes } from '@/data/therapists'
import { useState, useMemo } from 'react'
import { Search, MapPin, CreditCard, X } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

export default function TherapistSearch() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [stateFilter, setStateFilter] = useState(searchParams.get('state') || '')
  const [zipFilter, setZipFilter] = useState(searchParams.get('zip') || '')
  const [insuranceFilter, setInsuranceFilter] = useState(searchParams.get('insurance') || '')
  const [specialtyFilter, setSpecialtyFilter] = useState('')

  const filteredTherapists = useMemo(() => {
    return therapists.filter(therapist => {
      const matchesSearch = !searchQuery || 
        therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        therapist.title.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesState = !stateFilter || therapist.state === stateFilter
      const matchesZip = !zipFilter || therapist.zipCode === zipFilter
      const matchesInsurance = !insuranceFilter || therapist.insurance.includes(insuranceFilter)
      const matchesSpecialty = !specialtyFilter || therapist.specialties.some(s => s.toLowerCase().includes(specialtyFilter.toLowerCase()))
      
      return matchesSearch && matchesState && matchesZip && matchesInsurance && matchesSpecialty
    })
  }, [searchQuery, stateFilter, zipFilter, insuranceFilter, specialtyFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setStateFilter('')
    setZipFilter('')
    setInsuranceFilter('')
    setSpecialtyFilter('')
  }

  const hasActiveFilters = searchQuery || stateFilter || zipFilter || insuranceFilter || specialtyFilter

  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="section-title">Find Your Therapist</h1>
            <p className="section-subtitle">
              Search by name, location, zip code, or insurance to find the perfect therapist for you
            </p>
          </div>

          {/* Search Filters */}
          <div className="card border-0 shadow-lg p-4 mb-5" style={{ borderRadius: '20px' }}>
            <div className="row g-3">
              <div className="col-md-6 col-lg-3">
                <label className="form-label fw-semibold small mb-2">
                  <Search size={16} className="me-1" />
                  Search by Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Therapist name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="col-md-6 col-lg-2">
                <label className="form-label fw-semibold small mb-2">
                  <MapPin size={16} className="me-1" />
                  State
                </label>
                <select
                  className="form-select"
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                >
                  <option value="">All States</option>
                  {states.filter(s => s !== 'All States').map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 col-lg-2">
                <label className="form-label fw-semibold small mb-2">Zip Code</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Zip code..."
                  value={zipFilter}
                  onChange={(e) => setZipFilter(e.target.value)}
                />
              </div>
              <div className="col-md-6 col-lg-3">
                <label className="form-label fw-semibold small mb-2">
                  <CreditCard size={16} className="me-1" />
                  Insurance
                </label>
                <select
                  className="form-select"
                  value={insuranceFilter}
                  onChange={(e) => setInsuranceFilter(e.target.value)}
                >
                  <option value="">All Insurance</option>
                  {insuranceTypes.filter(i => i !== 'All Insurance').map(insurance => (
                    <option key={insurance} value={insurance}>{insurance}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 col-lg-2">
                <label className="form-label fw-semibold small mb-2">Specialty</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Specialty..."
                  value={specialtyFilter}
                  onChange={(e) => setSpecialtyFilter(e.target.value)}
                />
              </div>
            </div>
            {hasActiveFilters && (
              <div className="mt-3 d-flex justify-content-between align-items-center">
                <span className="text-muted small">
                  {filteredTherapists.length} therapist{filteredTherapists.length !== 1 ? 's' : ''} found
                </span>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={clearFilters}
                >
                  <X size={16} className="me-1" />
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          {filteredTherapists.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <Search size={64} className="text-muted opacity-50" />
              </div>
              <h4 className="fw-bold mb-3">No therapists found</h4>
              <p className="text-muted mb-4">Try adjusting your search criteria or clear filters to see all therapists.</p>
              {hasActiveFilters && (
                <button className="btn btn-primary" onClick={clearFilters}>
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="row">
              {filteredTherapists.map((therapist, index) => (
                <TherapistCard key={index} therapist={therapist} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

