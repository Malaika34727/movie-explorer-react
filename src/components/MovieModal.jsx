import { useEffect, useState } from 'react'
import { CalendarDays, Clock3, Star, X } from 'lucide-react'
import { getMovieDetails } from '../services/movieApi'
import Loading from './Loading'
import ErrorMessage from './ErrorMessage'
import '../styles/modal.css'

export default function MovieModal({ movieId, onClose }) {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryVersion, setRetryVersion] = useState(0)

  useEffect(() => {
    if (!movieId) return
    const controller = new AbortController()
    queueMicrotask(() => {
      if (!controller.signal.aborted) {
        setLoading(true)
        setError('')
      }
    })
    document.body.classList.add('modal-open')

    getMovieDetails(movieId, controller.signal)
      .then(setMovie)
      .catch((reason) => {
        if (reason.name !== 'AbortError') setError(reason.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      controller.abort()
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [movieId, onClose, retryVersion])

  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : movie?.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null

  return (
    <div className="modal-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="movie-modal" role="dialog" aria-modal="true" aria-label="Movie details">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close movie details">
          <X size={22} />
        </button>
        {loading && <div className="modal-loading"><Loading cards={1} /></div>}
        {error && <ErrorMessage message={error} onRetry={() => setRetryVersion((version) => version + 1)} />}
        {!loading && !error && movie && (
          <div className="modal-layout">
            <div className="modal-image">
              {backdropUrl ? (
                <img src={backdropUrl} alt={`${movie.title || 'Movie'} backdrop`} />
              ) : (
                <div className="poster-fallback"><span>{movie.title || 'No image'}</span></div>
              )}
            </div>
            <div className="modal-details">
              <p className="modal-eyebrow">Movie Details</p>
              <h2>{movie.title || 'Untitled'}</h2>
              <div className="meta-row">
                <span><CalendarDays size={16} /> {movie.release_date || 'N/A'}</span>
                <span><Star size={16} fill="currentColor" /> {Number(movie.vote_average || 0).toFixed(1)}</span>
                {movie.runtime ? <span><Clock3 size={16} /> {movie.runtime} min</span> : null}
              </div>
              <div className="genre-list">
                {(movie.genres || []).map((genre) => <span key={genre.id}>{genre.name}</span>)}
              </div>
              <p className="overview">{movie.overview || 'No overview is available for this movie.'}</p>
              <p className="language"><strong>Language:</strong> {movie.spoken_languages?.[0]?.english_name || movie.original_language?.toUpperCase() || 'N/A'}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
