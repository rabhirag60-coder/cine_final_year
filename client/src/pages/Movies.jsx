import { useState, useEffect } from 'react';
import { request } from '../api/api';
import MovieCard from '../components/MovieCard';
import './Movies.css';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request('/api/movies')
      .then(setMovies)
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="movies-page loading">Loading...</div>;

  return (
    <div className="movies-page">
      <h1>Browse movies</h1>
      {movies.length === 0 ? (
        <p className="movies-empty">No movies in the database. Run the server seed script.</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} showRating showWatchlist />
          ))}
        </div>
      )}
    </div>
  );
}
