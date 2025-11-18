import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ paddingTop: '150px', minHeight: '70vh' }}>
      <div className="container text-center">
        <h1 className="display-1 fw-bold">404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="lead mb-4">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn btn-primary btn-lg">
          Go Back Home →
        </Link>
      </div>
    </div>
  )
}

