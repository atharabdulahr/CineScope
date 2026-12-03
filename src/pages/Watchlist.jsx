
import { Link } from 'react-router-dom'
import { Bookmark, Trash2, Star, Calendar, Film } from 'lucide-react'
import { useWatchlist } from '../context/WatchlistContext'

function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist()

  return (
    <section className="page-container watchlist-page">
      <span className="section-label">YOUR PERSONAL COLLECTION</span>
      <h1>My Watchlist</h1>
      <p className="watchlist-description">
        Keep track of the movies you want to watch.
      </p>

      {watchlist.length === 0 ? (
        <div className="empty-placeholder watchlist-empty">
          <Bookmark size={42} />
          <h3>Your watchlist is empty</h3>
          <p>
            Discover movies and save your favorites to watch them later.
          </p>
          <Link to="/explore" className="explore-button">
            Explore Movies
          </Link>
        </div>
      ) : (
        <>
          <div className="watchlist-heading">
            <h2>Saved Movies</h2>
            <span>{watchlist.length} movies saved</span>
          </div>

          <div className="movie-grid">
            {watchlist.map((movie) => (
              <div className="watchlist-card" key={movie.id}>
                <Link
                  to={`/movie/${movie.id}`}
                  className="watchlist-card-link"
                >
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <Film size={30} />
                    </div>
                  )}

                  <div className="movie-info">
                    <h3>{movie.title}</h3>

                    <div className="movie-meta">
                      <span>
                        <Star size={14} />
                        {movie.vote_average?.toFixed(1) || 'N/A'}
                      </span>

                      <span>
                        <Calendar size={14} />
                        {movie.release_date
                          ? movie.release_date.slice(0, 4)
                          : 'Unknown'}
                      </span>
                    </div>
                  </div>
                </Link>

                <button
                  className="remove-watchlist-button"
                  onClick={() => removeFromWatchlist(movie.id)}
                  aria-label={`Remove ${movie.title} from watchlist`}
                  title="Remove from Watchlist"
                >
                  <Trash2 size={17} />
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Watchlist
