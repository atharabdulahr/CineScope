
import { Link } from 'react-router-dom'
import { Star, Calendar } from 'lucide-react'

function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : 'Unknown'

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-poster"
        />
      ) : (
        <div className="poster-placeholder">
          No Poster Available
        </div>
      )}

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <div className="movie-meta">
          <span>
            <Star size={14} />
            {movie.vote_average?.toFixed(1) ?? 'N/A'}
          </span>

          <span>
            <Calendar size={14} />
            {releaseYear}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard
