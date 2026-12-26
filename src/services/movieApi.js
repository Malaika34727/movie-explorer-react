const API_BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

async function request(path, params = {}, signal) {
  if (!API_KEY) {
    throw new Error('TMDB API key is missing. Check your .env configuration.')
  }

  const url = new URL(`${API_BASE_URL}${path}`)
  url.searchParams.set('api_key', API_KEY)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value))
    }
  })

  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status}).`)
  }

  return response.json()
}

export function getPopularMovies(page = 1, signal) {
  return request('/movie/popular', { page }, signal)
}

export function searchMovies(query, page = 1, signal) {
  return request('/search/movie', { query, page, include_adult: false }, signal)
}

export function getGenres(signal) {
  return request('/genre/movie/list', {}, signal)
}

export function getMovieDetails(id, signal) {
  return request(`/movie/${id}`, {}, signal)
}
