import MovieCard from './MovieCard'

export default function MovieGrid({ movies, onDetails }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDetails={onDetails} />
      ))}
    </div>
  )
}
