
import { Search, X } from 'lucide-react'

function SearchBar({ value, onChange, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch()
  }

  function handleClear() {
    onChange('')
    onSearch('')
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={20} />

      <input
        type="text"
        placeholder="Search for movies..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      {value && (
        <button
          type="button"
          className="clear-search"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}

      <button type="submit" className="search-submit">
        Search
      </button>
    </form>
  )
}

export default SearchBar
