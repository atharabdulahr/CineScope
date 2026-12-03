
import { useEffect, useState } from 'react'
import { getPopularMovies } from '../services/tmdb'

function ApiTest() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function testConnection() {
      try {
        setLoading(true)

        const data = await getPopularMovies()

        setMovies(data.results || [])
      } catch (err) {
        setError(err.message)
        console.error('TMDB Error:', err)
      } finally {
        setLoading(false)
      }
    }

    testConnection()
  }, [])

  return (
    <section style={{ padding: '60px 7%', color: 'white' }}>
      <h1>TMDB API Connection Test</h1>

      {loading && <p>Connecting to TMDB API...</p>}

      {error && (
        <div style={{ color: '#ff6b6b' }}>
          <h3>Connection Failed</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div>
          <h3 style={{ color: '#70d69b' }}>
            TMDB API Connected Successfully!
          </h3>

          <p>Movies received: {movies.length}</p>

          {movies.slice(0, 5).map((movie) => (
            <div
              key={movie.id}
              style={{
                padding: '15px',
                marginTop: '12px',
                background: '#202124',
                borderRadius: '8px',
              }}
            >
              <strong>{movie.title}</strong>
              <p>Rating: {movie.vote_average}</p>
              <p>Release: {movie.release_date || 'Unknown'}</p>
              <p>Movie ID: {movie.id}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ApiTest
