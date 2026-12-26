import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Search className="search-icon" size={20} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search movies..."
        aria-label="Search movies"
      />
      {value && (
        <button type="button" className="clear-button" onClick={() => onChange('')} aria-label="Clear search">
          <X size={18} />
        </button>
      )}
    </div>
  )
}
