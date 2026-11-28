
import { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;
