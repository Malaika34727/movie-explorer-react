import { CalendarDays, Star } from 'lucide-react'
import '../styles/movies.css'

export default function MovieCard({ movie, onDetails }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A'
  const rating = Number(movie.vote_average || 0).toFixed(1)

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {posterUrl ? (
          <img src={posterUrl} alt={`${movie.title || 'Movie'} poster`} loading="lazy" />
        ) : (
          <div className="poster-fallback" role="img" aria-label="Poster unavailable">
            <span>{movie.title || 'No poster'}</span>
          </div>
        )}
        <div className="rating-badge" aria-label={`Rating ${rating} out of 10`}>
          <Star size={14} fill="currentColor" />
          <span>{rating}</span>
        </div>
      </div>
      <div className="card-content">
        <h3>{movie.title || 'Untitled'}</h3>
        <p className="release-date"><CalendarDays size={15} /> {releaseYear}</p>
        <button type="button" className="details-button" onClick={() => onDetails(movie.id)}>
          View Details
        </button>
      </div>
    </article>
  )
}
