import ServiceCard from '@/components/ServiceCard'
import { services } from '@/data/services'
import Link from 'next/link'

export const metadata = {
  title: 'Our Services - Healing Minds Therapy',
  description: 'Comprehensive mental health services including individual therapy, couples counseling, child therapy, trauma therapy, and medication management.',
}

export default function ServicesPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="section-title">Our Services</h1>
            <p className="section-subtitle">
              Comprehensive mental health services tailored to your unique needs
            </p>
          </div>

          <div className="row">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4">Why Choose Our Services?</h2>
              <ul className="list-unstyled">
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                  <div>
                    <h5 className="fw-bold">Evidence-Based Treatment</h5>
                    <p className="text-muted">All our services are based on proven, research-backed therapeutic approaches.</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                  <div>
                    <h5 className="fw-bold">Personalized Care</h5>
                    <p className="text-muted">Treatment plans are customized to meet your specific needs and goals.</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                  <div>
                    <h5 className="fw-bold">Experienced Professionals</h5>
                    <p className="text-muted">Our team consists of licensed, experienced therapists and mental health professionals.</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                  <div>
                    <h5 className="fw-bold">Flexible Scheduling</h5>
                    <p className="text-muted">We offer appointments that fit your schedule, including evening and weekend options.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=500&fit=crop" 
                alt="Therapy services" 
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Ready to Get Started?</h2>
          <p className="lead mb-4">Contact us today to learn more about our services or to schedule an appointment.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Book Your Appointment →
          </Link>
        </div>
      </section>
    </div>
  )
}

