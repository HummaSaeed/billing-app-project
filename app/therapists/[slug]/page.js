import { therapists } from '@/data/therapists'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Star, MapPin, Calendar, Mail, Phone } from 'lucide-react'

export async function generateStaticParams() {
  return therapists.map((therapist) => ({
    slug: therapist.slug,
  }))
}

export async function generateMetadata({ params }) {
  const therapist = therapists.find(t => t.slug === params.slug)
  if (!therapist) return {}
  
  return {
    title: `${therapist.name} - ${therapist.title} | Healing Minds Therapy`,
    description: therapist.bio,
  }
}

export default function TherapistPage({ params }) {
  const therapist = therapists.find(t => t.slug === params.slug)

  if (!therapist) {
    notFound()
  }

  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="card">
                <div className="card-body text-center">
                  <img 
                    src={therapist.image || `https://ui-avatars.com/api/?name=${therapist.name}&size=300&background=667eea&color=fff`}
                    alt={therapist.name}
                    className="img-fluid rounded-circle mb-3"
                    style={{ width: '250px', height: '250px', objectFit: 'cover' }}
                  />
                  <h2 className="h4 fw-bold">{therapist.name}</h2>
                  <p className="text-muted">{therapist.title}</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill="#ffc107" color="#ffc107" />
                    ))}
                    <span className="ms-2">({therapist.reviews} reviews)</span>
                  </div>
                  <div className="mb-3">
                    <MapPin size={18} className="me-2" />
                    {therapist.location}
                  </div>
                  <div className="mb-3">
                    <strong>Experience:</strong> {therapist.experience}
                  </div>
                  <div className="mb-4">
                    <strong>Education:</strong> {therapist.education}
                  </div>
                  <Link href="/contact" className="btn btn-primary w-100 mb-2">
                    <Calendar size={18} className="me-2" />
                    Book Appointment
                  </Link>
                  <Link href="/contact" className="btn btn-outline-primary w-100">
                    <Mail size={18} className="me-2" />
                    Contact
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-lg-8">
              <div className="card">
                <div className="card-body">
                  <h3 className="fw-bold mb-4">About {therapist.name}</h3>
                  <p className="lead">{therapist.bio}</p>
                  
                  <h4 className="fw-bold mt-5 mb-3">Specialties</h4>
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {therapist.specialties.map((specialty, idx) => (
                      <span key={idx} className="badge bg-primary" style={{ fontSize: '1rem', padding: '8px 16px' }}>
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <h4 className="fw-bold mt-5 mb-3">Approach to Therapy</h4>
                  <p>
                    {therapist.name} uses evidence-based therapeutic approaches tailored to each client&apos;s unique needs. 
                    With {therapist.experience} of experience, {therapist.name.split(' ')[0]} creates a safe, 
                    non-judgmental space where clients can explore their thoughts, feelings, and experiences.
                  </p>

                  <h4 className="fw-bold mt-5 mb-3">Education & Credentials</h4>
                  <ul>
                    <li>{therapist.education}</li>
                    <li>Licensed in {therapist.location}</li>
                    <li>{therapist.experience} of clinical experience</li>
                  </ul>

                  <div className="mt-5 p-4 bg-light rounded">
                    <h5 className="fw-bold mb-3">Ready to Get Started?</h5>
                    <p>Book an appointment with {therapist.name.split(' ')[0]} today and take the first step towards better mental health.</p>
                    <Link href="/contact" className="btn btn-primary">
                      Schedule Your Appointment →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

