import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { request } from '../api/api';
import './MovieByTmdb.css';

/**
 * Resolves a TMDB movie id to our catalog movie and redirects to /movie/:id
 * so the user can read/write reviews. If not in catalog, shows a friendly message.
 */
export default function MovieByTmdb() {
  const { tmdbId } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // 'loading' | 'found' | 'not-found' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!tmdbId) {
      setStatus('error');
      setErrorMessage('Invalid movie');
      return;
    }
    request(`/api/movies/by-tmdb/${tmdbId}`)
      .then((movie) => {
        if (movie && movie._id) {
          setStatus('found');
          navigate(`/movie/${movie._id}`, { replace: true });
        } else {
          setStatus('not-found');
        }
      })
      .catch((err) => {
        setStatus(err.message?.toLowerCase().includes('not in catalog') ? 'not-found' : 'error');
        setErrorMessage(err.message || 'Something went wrong');
      });
  }, [tmdbId, navigate]);

  if (status === 'loading' || status === 'found') {
    return (
      <div className="movie-by-tmdb">
        <p>Loading…</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="movie-by-tmdb">
        <p>{errorMessage}</p>
        <Link to="/discover">Back to Discover</Link>
      </div>
    );
  }

  return (
    <div className="movie-by-tmdb movie-by-tmdb-not-found">
      <h2>Movie not in catalog yet</h2>
      <p>This trending movie hasn’t been added to CineSense. Reviews are available once an admin adds it from TMDB.</p>
      <p>
        <Link to="/discover" className="movie-by-tmdb-link">Browse Discover</Link>
        {' · '}
        <Link to="/movies" className="movie-by-tmdb-link">Browse all movies</Link>
      </p>
    </div>
  );
}
