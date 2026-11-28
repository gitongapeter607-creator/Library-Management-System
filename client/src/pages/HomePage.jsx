
import { useState, useEffect } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/genres`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load genres');
        }
        return response.json();
      })
      .then(data => setGenres(data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div className="container">
      <h1>Library Management System</h1>
      <p>Browse and discover books in our library.</p>

      <SearchBar onSearch={setSearch} />

      <select
        value={genreId}
        onChange={e => setGenreId(e.target.value)}
      >
        <option value="">All Genres</option>

        {genres.map(genre => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <BookGrid search={search} genreId={genreId} />
    </div>
  );
}

export default HomePage;
