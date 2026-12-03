
import { useEffect, useState } from 'react'
import { Film, ChevronLeft, ChevronRight } from 'lucide-react'

import MovieCard from '../components/MovieCard'
import SearchBar from '../components/SearchBar'

import {
  getPopularMovies,
  searchMovies,
  getMovieGenres,
  getMoviesByGenre,
} from '../services/tmdb'

function Explore() {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchGenres() {
      try {
        const data = await getMovieGenres()
        setGenres(data.genres || [])
      } catch (err) {
        console.error('Genre Error:', err)
      }
    }

    fetchGenres()
  }, [])

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true)
        setError('')

        let data

        if (submittedQuery.trim()) {
          data = await searchMovies(submittedQuery, page)
        } else if (selectedGenre) {
          data = await getMoviesByGenre(selectedGenre, page)
        } else {
          data = await getPopularMovies(page)
        }

        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
      } catch (err) {
        console.error('Movie Error:', err)
        setError(err.message || 'Failed to load movies.')
        setMovies([])
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [submittedQuery, selectedGenre, page])

  function handleSearch(query = searchQuery) {
    setPage(1)
    setSelectedGenre('')
    setSubmittedQuery(query.trim())
  }

  function handleGenreChange(genreId) {
    setPage(1)
    setSearchQuery('')
    setSubmittedQuery('')
    setSelectedGenre(genreId)
  }

  function handlePageChange(newPage) {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="page-container explore-page">
      <span className="section-label">DISCOVER CINEMA</span>
      <h1>Explore Movies</h1>
      <p className="explore-description">
        Discover movies, explore genres, and find your next favorite film.
      </p>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onSearch={handleSearch}
      />

      <div className="genre-section">
        <button
          className={`genre-button ${selectedGenre === '' ? 'active' : ''}`}
          onClick={() => handleGenreChange('')}
        >
          All Movies
        </button>

        {genres.map((genre) => (
          <button
            key={genre.id}
            className={`genre-button ${
              selectedGenre === String(genre.id) ? 'active' : ''
            }`}
            onClick={() => handleGenreChange(String(genre.id))}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <div className="explore-heading">
        <h2>
          {submittedQuery
            ? `Search results: "${submittedQuery}"`
            : selectedGenre
              ? genres.find(
                  (genre) => String(genre.id) === selectedGenre
                )?.name || 'Movies'
              : 'Popular Movies'}
        </h2>

        {!loading && !error && (
          <span>{movies.length} movies displayed</span>
        )}
      </div>

      {loading && (
        <div className="empty-placeholder">
          <p>Loading movies...</p>
        </div>
      )}

      {error && (
        <div className="empty-placeholder">
          <Film size={35} />
          <h3>Unable to load movies</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && movies.length === 0 && (
        <div className="empty-placeholder">
          <Film size={35} />
          <h3>No movies found</h3>
          <p>Try another movie title or select a different genre.</p>
        </div>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Explore
