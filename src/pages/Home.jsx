import { Film, Search, Bookmark, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Film size={15} />
            YOUR CINEMA DISCOVERY
          </span>

          <h1>
            Stories worth
            <br />
            <span>discovering.</span>
          </h1>

          <p>
            Explore extraordinary films, discover new stories,
            and build your own personal movie collection.
          </p>

          <div className="hero-actions">
            <Link to="/explore" className="btn-primary">
  <Compass size={17} />
  Explore Movies
</Link>

<Link to="/watchlist" className="btn-secondary">
  <Bookmark size={17} />
  My Watchlist
</Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DISCOVER YOUR NEXT FAVORITE FILM</span>
          <span>01 — CINESCOPE</span>
        </div>
      </section>

      <section className="intro">
        <div>
          <span className="section-label">
            THE WORLD OF CINEMA
          </span>
          <h2>Find your next story.</h2>
        </div>

        <p>
          A place to explore films, discover hidden gems,
          and keep track of the stories you love.
        </p>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <span>01</span>
          <Search size={23} />
          <h3>Discover</h3>
          <p>Find films that match your interests.</p>
        </div>

        <div className="feature-card">
          <span>02</span>
          <Film size={23} />
          <h3>Explore</h3>
          <p>Explore stories from around the world.</p>
        </div>

        <div className="feature-card">
          <span>03</span>
          <Bookmark size={23} />
          <h3>Collect</h3>
          <p>Build your own personal watchlist.</p>
        </div>
      </section>
    </>
  )
}

export default Home
