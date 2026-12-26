export default function GenreFilter({ genres, selectedGenre, onChange }) {
  return (
    <label className="genre-filter">
      <span>Filter by genre</span>
      <select value={selectedGenre} onChange={(event) => onChange(event.target.value)}>
        <option value="">All Genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={String(genre.id)}>{genre.name}</option>
        ))}
      </select>
    </label>
  )
}
