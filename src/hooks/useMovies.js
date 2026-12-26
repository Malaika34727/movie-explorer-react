import { useEffect, useMemo, useState } from 'react'
import { getGenres, getPopularMovies, searchMovies } from '../services/movieApi'

export default function useMovies() {
  const [movies, setMovies] = useState([])
  const [featuredMovies, setFeaturedMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 400)
    return () => window.clearTimeout(timer)
  }, [searchTerm])

  useEffect(() => {
    const controller = new AbortController()
    getGenres(controller.signal)
      .then((data) => setGenres(Array.isArray(data.genres) ? data.genres : []))
      .catch((reason) => {
        if (reason.name !== 'AbortError') setError(reason.message)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    queueMicrotask(() => {
      if (!controller.signal.aborted) {
        setLoading(true)
        setError('')
      }
    })

    const loadMovies = debouncedSearch
      ? searchMovies(debouncedSearch, 1, controller.signal)
      : getPopularMovies(1, controller.signal)

    loadMovies
      .then((data) => {
        const results = Array.isArray(data.results) ? data.results : []
        setMovies(results)
        if (!debouncedSearch) setFeaturedMovies(results)
      })
      .catch((reason) => {
        if (reason.name !== 'AbortError') setError(reason.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [debouncedSearch, requestVersion])

  const filteredMovies = useMemo(() => {
    if (!selectedGenre) return movies
    const genreId = Number(selectedGenre)
    return movies.filter((movie) => Array.isArray(movie.genre_ids) && movie.genre_ids.includes(genreId))
  }, [movies, selectedGenre])

  const retry = () => setRequestVersion((version) => version + 1)
  const clearSearch = () => setSearchTerm('')

  return {
    movies: filteredMovies,
    featuredMovies,
    genres,
    searchTerm,
    setSearchTerm,
    selectedGenre,
    setSelectedGenre,
    loading,
    error,
    clearSearch,
    retry,
  }
}
