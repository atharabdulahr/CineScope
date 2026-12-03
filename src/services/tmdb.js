
const BASE_URL = 'https://api.themoviedb.org/3'
const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN

async function tmdbFetch(endpoint) {
  if (!TOKEN) {
    throw new Error('TMDB token belum dikonfigurasi. Periksa file .env')
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
  })

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`)
  }

  return response.json()
}

export function getPopularMovies(page = 1) {
  return tmdbFetch(
    `/movie/popular?language=id-ID&page=${page}`
  )
}

export function searchMovies(query, page = 1) {
  return tmdbFetch(
    `/search/movie?query=${encodeURIComponent(query)}&language=id-ID&page=${page}`
  )
}

export function getMovieDetails(id) {
  return tmdbFetch(
    `/movie/${id}?language=id-ID&append_to_response=credits,videos`
  )
}

export function getMovieGenres() {
  return tmdbFetch('/genre/movie/list?language=id-ID')
}

export function getMoviesByGenre(genreId, page = 1) {
  return tmdbFetch(
    `/discover/movie?with_genres=${genreId}&language=id-ID&sort_by=popularity.desc&page=${page}`
  )
}
