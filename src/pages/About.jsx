
import {
  Film,
  Search,
  Bookmark,
  Database,
  Code2,
  Clapperboard,
} from 'lucide-react'

function About() {
  const features = [
    {
      icon: Search,
      title: 'Discover Movies',
      description:
        'Explore popular movies and discover films from different genres.',
    },
    {
      icon: Film,
      title: 'Movie Details',
      description:
        'Get movie information including synopsis, rating, cast, and trailers.',
    },
    {
      icon: Bookmark,
      title: 'Personal Watchlist',
      description:
        'Save your favorite movies and access them anytime.',
    },
  ]

  const technologies = [
    'React JS',
    'Vite',
    'React Router',
    'TMDB API',
    'JavaScript',
    'CSS',
  ]

  return (
    <section className="page-container about-page">
      <div className="about-hero">
        <span className="section-label">ABOUT THE PROJECT</span>

        <h1>
          Discover Cinema.
          <br />
          <span>Experience Stories.</span>
        </h1>

        <p>
          CineScope is a movie discovery application designed
          to help users explore movies, discover new stories,
          and organize their personal movie watchlist.
        </p>
      </div>

      <div className="about-section">
        <span className="section-label">OUR PURPOSE</span>
        <h2>What is CineScope?</h2>

        <p>
          CineScope provides an accessible platform for movie
          enthusiasts to search for films, explore different
          genres, view detailed movie information, and save
          movies they want to watch later.
        </p>

        <p>
          Movie information is retrieved through The Movie
          Database (TMDB) API, allowing users to access
          up-to-date movie information.
        </p>
      </div>

      <div className="about-section">
        <span className="section-label">WHAT YOU CAN DO</span>
        <h2>Explore Our Features</h2>

        <div className="about-feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div className="about-feature-card" key={feature.title}>
                <Icon size={28} />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="about-section technology-section">
        <span className="section-label">BUILT WITH</span>
        <h2>Technologies Used</h2>

        <div className="technology-list">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="about-credit">
        <Clapperboard size={35} />
        <h2>CineScope</h2>
        <p>Stories worth discovering.</p>
        <span>© 2026 CINE SCOPE. ALL RIGHTS RESERVED.</span>
      </div>
    </section>
  )
}

export default About
