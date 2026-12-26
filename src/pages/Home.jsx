import { useCallback, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import GenreFilter from '../components/GenreFilter'
import MovieGrid from '../components/MovieGrid'
import MovieModal from '../components/MovieModal'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import Footer from '../components/Footer'
import useMovies from '../hooks/useMovies'
import '../styles/responsive.css'

export default function Home() {
  const [selectedMovieId, setSelectedMovieId] = useState(null)
  const closeMovieModal = useCallback(() => setSelectedMovieId(null), [])
  const {
    movies,
    featuredMovies,
    genres,
    searchTerm,
    setSearchTerm,
    selectedGenre,
    setSelectedGenre,
    loading,
    error,
    retry,
  } = useMovies()

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          movies={featuredMovies}
          loading={loading && featuredMovies.length === 0}
          onDetails={setSelectedMovieId}
        />
        <section className="movies-section" id="popular">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{searchTerm ? 'Search results' : 'Now trending'}</p>
              <h2>
                {searchTerm ? <>Results for <span className="gradient-text">“{searchTerm}”</span></> : <>Popular <span className="gradient-text">Movies</span></>}
              </h2>
            </div>
            <GenreFilter
              genres={genres}
              selectedGenre={selectedGenre}
              onChange={setSelectedGenre}
            />
          </div>
          {loading && <Loading />}
          {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
          {!loading && !error && movies.length === 0 && (
            <div className="status-message empty-message">
              <h3>No movies found</h3>
              <p>Try a different title or choose another genre.</p>
            </div>
          )}
          {!loading && !error && movies.length > 0 && (
            <MovieGrid movies={movies} onDetails={setSelectedMovieId} />
          )}
        </section>
      </main>
      <Footer />
      {selectedMovieId && (
        <MovieModal movieId={selectedMovieId} onClose={closeMovieModal} />
      )}
    </div>
  )
}
