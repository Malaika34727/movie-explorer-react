export default function Loading({ cards = 8 }) {
  return (
    <div className="movie-grid" aria-label="Loading movies" aria-live="polite">
      {Array.from({ length: cards }, (_, index) => (
        <div className="movie-card skeleton-card" key={index}>
          <div className="skeleton skeleton-poster" />
          <div className="card-content">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-button" />
          </div>
        </div>
      ))}
    </div>
  )
}
