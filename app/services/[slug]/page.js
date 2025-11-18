import { services } from '@/data/services'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }) {
  const service = services.find(s => s.slug === params.slug)
  if (!service) return {}
  
  return {
    title: `${service.title} - Healing Minds Therapy`,
    description: service.description,
  }
}

export default function ServicePage({ params }) {
  const service = services.find(s => s.slug === params.slug)

  if (!service) {
    notFound()
  }

  const serviceDetails = {
    'individual-therapy': {
      benefits: [
        'Personalized treatment plan tailored to your needs',
        'Safe, confidential space to explore your thoughts and feelings',
        'Evidence-based therapeutic approaches',
        'Flexible scheduling to fit your lifestyle',
        'Support for a wide range of mental health concerns'
      ],
      whatToExpect: 'Individual therapy sessions typically last 50-60 minutes. During your first session, your therapist will conduct an assessment to understand your concerns, goals, and history. Together, you\'ll develop a treatment plan that addresses your specific needs.',
      whoCanBenefit: 'Individual therapy can benefit anyone dealing with anxiety, depression, stress, trauma, relationship issues, life transitions, grief, or any other mental health concern.'
    },
    'couples-therapy': {
      benefits: [
        'Improved communication skills',
        'Better conflict resolution strategies',
        'Increased intimacy and connection',
        'Tools to navigate relationship challenges',
        'Support during major life transitions'
      ],
      whatToExpect: 'Couples therapy sessions are typically 60-90 minutes. Your therapist will help you and your partner identify patterns, improve communication, and work through conflicts in a safe, neutral environment.',
      whoCanBenefit: 'Couples therapy can help couples at any stage of their relationship, whether you\'re dating, engaged, married, or in a long-term partnership. It\'s beneficial for couples dealing with communication issues, conflicts, infidelity, or simply wanting to strengthen their relationship.'
    },
    'child-therapy': {
      benefits: [
        'Age-appropriate therapeutic approaches',
        'Support for emotional and behavioral challenges',
        'Improved coping skills',
        'Better family communication',
        'Early intervention for mental health concerns'
      ],
      whatToExpect: 'Child therapy sessions are tailored to your child\'s age and developmental stage. Therapists use play therapy, art therapy, and other age-appropriate techniques. Parents are often involved in the treatment process.',
      whoCanBenefit: 'Child therapy can help children and adolescents dealing with anxiety, depression, behavioral issues, ADHD, trauma, school problems, social difficulties, or family transitions.'
    },
    'trauma-therapy': {
      benefits: [
        'Specialized trauma-informed care',
        'Evidence-based trauma treatments (EMDR, TF-CBT)',
        'Safe space to process traumatic experiences',
        'Reduced trauma symptoms',
        'Improved quality of life'
      ],
      whatToExpect: 'Trauma therapy uses specialized approaches designed to help you process and heal from traumatic experiences. Your therapist will work at your pace, ensuring you feel safe and in control throughout the process.',
      whoCanBenefit: 'Trauma therapy is for anyone who has experienced trauma, including childhood trauma, abuse, accidents, natural disasters, violence, or other traumatic events. It can help with PTSD, complex trauma, and trauma-related symptoms.'
    },
    'anxiety-therapy': {
      benefits: [
        'Effective anxiety management strategies',
        'Reduced anxiety symptoms',
        'Improved coping skills',
        'Better quality of life',
        'Tools to prevent future anxiety'
      ],
      whatToExpect: 'Anxiety therapy typically uses cognitive-behavioral therapy (CBT) and other evidence-based approaches. You\'ll learn to identify anxiety triggers, challenge anxious thoughts, and develop coping strategies.',
      whoCanBenefit: 'Anxiety therapy can help anyone dealing with generalized anxiety, panic attacks, social anxiety, phobias, or other anxiety-related concerns.'
    },
    'medication-management': {
      benefits: [
        'Comprehensive psychiatric evaluation',
        'Personalized medication treatment',
        'Ongoing monitoring and adjustments',
        'Coordination with therapy services',
        'Education about medications'
      ],
      whatToExpect: 'Medication management involves an initial psychiatric evaluation, followed by regular follow-up appointments to monitor your response to medication and make any necessary adjustments.',
      whoCanBenefit: 'Medication management can be beneficial for individuals with depression, anxiety, bipolar disorder, ADHD, or other mental health conditions that may benefit from medication as part of their treatment plan.'
    }
  }

  const details = serviceDetails[service.slug] || {
    benefits: ['Professional, compassionate care', 'Evidence-based treatment', 'Personalized approach'],
    whatToExpect: 'Our therapists will work with you to develop a treatment plan that meets your specific needs.',
    whoCanBenefit: 'This service can benefit anyone seeking professional mental health support.'
  }

  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section-padding bg-light">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-8 mx-auto text-center">
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{service.icon}</div>
              <h1 className="display-4 fw-bold mb-4">{service.title}</h1>
              <p className="lead">{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4">
              <h2 className="fw-bold mb-4">Benefits</h2>
              <ul className="list-unstyled">
                {details.benefits.map((benefit, idx) => (
                  <li key={idx} className="mb-3 d-flex align-items-start">
                    <CheckCircle size={24} className="text-primary me-3 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6 mb-4">
              <img 
                src={service.image} 
                alt={service.title} 
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4">
              <h2 className="fw-bold mb-4">What to Expect</h2>
              <p className="lead">{details.whatToExpect}</p>
            </div>
            <div className="col-lg-6 mb-4">
              <h2 className="fw-bold mb-4">Who Can Benefit</h2>
              <p className="lead">{details.whoCanBenefit}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="card gradient-bg-blue text-white p-5">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
                <p className="lead mb-0">Book an appointment today and take the first step towards better mental health.</p>
              </div>
              <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                <Link href="/contact" className="btn btn-light btn-lg">
                  Book Appointment <ArrowRight size={20} className="ms-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

