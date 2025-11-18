import { blogPosts } from '@/data/blog'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react'

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }) {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) return {}
  
  return {
    title: `${post.title} - Healing Minds Therapy Blog`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }) {
  const post = blogPosts.find(p => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div style={{ paddingTop: '100px' }}>
      <article className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <Link href="/blog" className="text-decoration-none mb-4 d-inline-flex align-items-center">
                <ArrowLeft size={18} className="me-2" />
                Back to Blog
              </Link>

              <div className="mb-4">
                <span className="badge bg-primary mb-3">{post.category}</span>
                <h1 className="display-4 fw-bold mb-4">{post.title}</h1>
                <div className="d-flex align-items-center text-muted mb-4">
                  <User size={18} className="me-2" />
                  <span className="me-4">{post.author}</span>
                  <Calendar size={18} className="me-2" />
                  <span className="me-4">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  <Clock size={18} className="me-2" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <div className="mb-5">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="img-fluid rounded-4 shadow mb-4"
                />
              </div>

              <div className="card">
                <div className="card-body p-4 p-md-5">
                  <div className="lead mb-4">{post.excerpt}</div>
                  
                  <div className="blog-content">
                    <p>
                      {post.content}
                    </p>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p>
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <h3 className="mt-5 mb-3">Key Takeaways</h3>
                    <ul>
                      <li>Professional mental health support is available and effective</li>
                      <li>Early intervention can make a significant difference</li>
                      <li>There&apos;s no shame in seeking help for mental health concerns</li>
                      <li>Treatment is personalized to meet your unique needs</li>
                    </ul>
                    <p className="mt-4">
                      If you or someone you know is struggling with mental health concerns, don&apos;t hesitate to reach out. Our team of experienced therapists is here to help you on your journey to better mental health.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 p-4 bg-light rounded">
                <h4 className="fw-bold mb-3">Ready to Get Started?</h4>
                <p>If this article resonated with you, consider reaching out to one of our therapists. We&apos;re here to support you on your mental health journey.</p>
                <Link href="/contact" className="btn btn-primary">
                  Book an Appointment →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

