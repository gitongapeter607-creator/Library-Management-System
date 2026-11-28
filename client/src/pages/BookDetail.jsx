
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Book not found');
        }

        return response.json();
      })
      .then(data => setBook(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading book details...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <Link to="/">Back to Books</Link>

      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>ISBN: {book.isbn}</p>
      <p>Published Year: {book.publishedYear || 'Not specified'}</p>
      <p>Total Copies: {book.totalCopies}</p>
      <p>Available Copies: {book.availableCopies}</p>
      <p>Genre: {book.genre?.name || 'Not specified'}</p>
    </div>
  );
}

export default BookDetail;
