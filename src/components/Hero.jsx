import { ArrowDown, Play, Star } from 'lucide-react'
import '../styles/hero.css'
import SearchBar from './SearchBar'

export default function Hero({ searchTerm, onSearchChange, movies = [], loading = false, onDetails }) {
  const featuredMovies = movies.filter((movie) => movie.poster_path).slice(0, 3)
  const heroBackdrop = featuredMovies[0]?.backdrop_path

  return (
    <section className="hero" id="home">
      {heroBackdrop && (
        <img
          className="hero-backdrop"
          src={`https://image.tmdb.org/t/p/w1280${heroBackdrop}`}
          alt=""
          fetchPriority="high"
        />
      )}
      <div className="hero-backdrop-shade" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-kicker">Find your next favourite story</p>
        <h1>
          Discover Your <span>Next Favourite</span> Movie
        </h1>
        <p className="hero-subtitle">
          Explore popular movies, discover new genres and find your next cinematic experience.
        </p>
        <SearchBar value={searchTerm} onChange={onSearchChange} />
        <a className="hero-explore-link" href="#popular">
          <span>Explore popular movies</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
      {featuredMovies.length > 0 && (
        <div className="hero-showcase" aria-label="Popular movies">
          <div className="showcase-label">
            <span className="showcase-live-dot" />
            <span>Popular right now</span>
          </div>
          <div className="showcase-posters">
            {featuredMovies.map((movie, index) => (
              <button
                className={`showcase-poster showcase-poster-${index + 1}`}
                key={movie.id}
                type="button"
                onClick={() => onDetails(movie.id)}
                aria-label={`View details for ${movie.title || 'movie'}`}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt=""
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
                {index === 0 && (
                  <span className="showcase-poster-info">
                    <span className="showcase-rating">
                      <Star size={13} fill="currentColor" />
                      {Number(movie.vote_average || 0).toFixed(1)}
                    </span>
                    <strong>{movie.title || 'Featured movie'}</strong>
                    <span className="showcase-play">
                      <Play size={12} fill="currentColor" />
                      View movie
                    </span>
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="showcase-caption">Stories worth staying in for.</p>
        </div>
      )}
      {featuredMovies.length === 0 && (
        <div className={`hero-showcase hero-showcase-placeholder ${loading ? 'is-loading' : ''}`} aria-hidden="true">
          <span className="placeholder-orbit placeholder-orbit-one" />
          <span className="placeholder-orbit placeholder-orbit-two" />
          <div className="placeholder-film-card">
            <span className="placeholder-film-icon"><Play size={22} fill="currentColor" /></span>
            <span className="placeholder-film-lines"><i /><i /><i /></span>
          </div>
          <div className="placeholder-caption">A world of stories awaits</div>
        </div>
      )}
    </section>
  )
}
