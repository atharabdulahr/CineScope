
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Star,
  Calendar,
  Clock,
  ArrowLeft,
  Play,
  Film,
  User,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react'

import { getMovieDetails } from '../services/tmdb'
import { useWatchlist } from '../context/WatchlistContext'

function MovieDetail() {
  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
    const {
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist()

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        setLoading(true)
        setError('')

        const data = await getMovieDetails(id)
        setMovie(data)
      } catch (err) {
        console.error('Movie Detail Error:', err)
        setError(err.message || 'Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }

    fetchMovieDetails()
  }, [id])

  if (loading) {
    return (
      <section className="page-container detail-status">
        <p>Loading movie details...</p>
      </section>
    )
  }

  if (error || !movie) {
    return (
      <section className="page-container detail-status">
        <Film size={40} />
        <h2>Movie not found</h2>
        <p>{error || 'The movie information is unavailable.'}</p>
        <Link to="/explore" className="back-button">
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
      </section>
    )
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : 'Unknown'

  const director = movie.credits?.crew?.find(
    (person) => person.job === 'Director'
  )

  const cast = movie.credits?.cast?.slice(0, 6) || []

  const trailer = movie.videos?.results?.find(
    (video) =>
      video.site === 'YouTube' &&
      video.type === 'Trailer' &&
      video.official
  ) || movie.videos?.results?.find(
    (video) =>
      video.site === 'YouTube' &&
      video.type === 'Trailer'
  )

  return (
    <section className="movie-detail-page">
      {backdropUrl && (
        <div
          className="detail-backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <div className="detail-content page-container">
        <Link to="/explore" className="back-button">
          <ArrowLeft size={17} />
          Back to Explore
        </Link>

        <div className="detail-main">
          <div className="detail-poster">
            {posterUrl ? (
              <img src={posterUrl} alt={movie.title} />
            ) : (
              <div className="poster-placeholder">
                <Film size={45} />
              </div>
            )}
          </div>

          <div className="detail-information">
            <span className="section-label">MOVIE INFORMATION</span>

            <h1>{movie.title}</h1>

            {movie.tagline && (
              <p className="movie-tagline">"{movie.tagline}"</p>
            )}

            <div className="detail-meta">
              <span>
                <Calendar size={16} />
                {releaseYear}
              </span>

              {movie.runtime > 0 && (
                <span>
                  <Clock size={16} />
                  {movie.runtime} min
                </span>
              )}

              <span>
                <Star size={16} />
                {movie.vote_average?.toFixed(1) || 'N/A'} / 10
              </span>
            </div>

            <div className="detail-genres">
              {movie.genres?.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>

<div className="detail-genres">
  {movie.genres?.map((genre) => (
    <span key={genre.id}>{genre.name}</span>
  ))}
</div>

<button
  className={`watchlist-button ${
    isInWatchlist(movie.id) ? 'saved' : ''
  }`}
  onClick={() => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id)
    } else {
      addToWatchlist(movie)
    }
  }}
>
  {isInWatchlist(movie.id) ? (
    <BookmarkCheck size={18} />
  ) : (
    <Bookmark size={18} />
  )}

  {isInWatchlist(movie.id)
    ? 'Remove from Watchlist'
    : 'Add to Watchlist'}
</button>

<div className="detail-overview">
  <h2>Overview</h2>
  <p>
    {movie.overview ||
      'No synopsis is available for this movie.'}
  </p>
</div>


            <div className="detail-overview">
              <h2>Overview</h2>
              <p>
                {movie.overview ||
                  'No synopsis is available for this movie.'}
              </p>
            </div>

            <div className="detail-extra">
              {director && (
                <div>
                  <span>DIRECTOR</span>
                  <strong>{director.name}</strong>
                </div>
              )}

              {movie.status && (
                <div>
                  <span>STATUS</span>
                  <strong>{movie.status}</strong>
                </div>
              )}

              {movie.original_language && (
                <div>
                  <span>LANGUAGE</span>
                  <strong>
                    {movie.original_language.toUpperCase()}
                  </strong>
                </div>
              )}
            </div>

            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="trailer-button"
              >
                <Play size={18} />
                Watch Trailer
              </a>
            )}
          </div>
        </div>

        {cast.length > 0 && (
          <div className="cast-section">
            <span className="section-label">THE PEOPLE BEHIND THE STORY</span>
            <h2>Top Cast</h2>

            <div className="cast-grid">
              {cast.map((person) => (
                <div className="cast-card" key={person.id}>
                  {person.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                      alt={person.name}
                    />
                  ) : (
                    <div className="cast-placeholder">
                      <User size={30} />
                    </div>
                  )}

                  <div>
                    <h3>{person.name}</h3>
                    <p>{person.character || 'Unknown role'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default MovieDetail
