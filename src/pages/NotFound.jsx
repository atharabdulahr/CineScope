
import { Link } from 'react-router-dom'
import { Film, ArrowLeft } from 'lucide-react'

function NotFound() {
  return (
    <section className="page-container not-found-page">
      <Film size={55} />

      <span className="section-label">404 — PAGE NOT FOUND</span>

      <h1>Lost in the Movies?</h1>

      <p>
        The page you're looking for doesn't exist or may
        have been moved.
      </p>

      <Link to="/" className="not-found-button">
        <ArrowLeft size={17} />
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
