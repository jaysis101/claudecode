import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, searchQuery }) {
  const [query, setQuery] = useState(searchQuery || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search requirements (e.g., 'authentication', 'FR1', 'audit')..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
      {query && (
        <button type="button" onClick={handleClear} className="clear-button">
          Clear
        </button>
      )}
    </form>
  );
}

export default SearchBar;
