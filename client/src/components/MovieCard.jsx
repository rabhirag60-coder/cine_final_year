import { useState } from 'react';
import { request } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './MovieCard.css';

export default function MovieCard({ movie, showRating = false, showWatchlist = false }) {
  const { user, refreshUser } = useAuth();
  const [rating, setRating] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [watchlistAdded, setWatchlistAdded] = useState(false);

  const currentRating = rating ?? (user?.ratings && user.ratings[movie._id]) ?? 0;

  const handleRate = async (score) => {
    if (!user) return;
    setSubmitting(true);
    try {
      await request('/api/users/me/ratings', {
        method: 'POST',
        body: JSON.stringify({ movieId: movie._id, score }),
      });
      setRating(score);
      refreshUser();
    } catch (e) {
      // ignore
    } finally {
      setSubmitting(false);
    }
  };

  const handleWatchlist = async () => {
    if (!user) return;
    setSubmitting(true);
    try {
      await request(`/api/users/me/watchlist/${movie._id}`, { method: 'POST' });
      setWatchlistAdded(true);
    } catch (e) {
      // ignore
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="movie-card">
      <div className="movie-card-poster">
        {movie.posterURL ? (
          <img src={movie.posterURL} alt={movie.title} />
        ) : (
          <div className="movie-card-placeholder">No poster</div>
        )}
      </div>
      <div className="movie-card-body">
        <h3 className="movie-card-title">{movie.title}</h3>
        {movie.releaseYear && <span className="movie-card-year">{movie.releaseYear}</span>}
        {movie.description && (
          <p className="movie-card-desc">{movie.description.slice(0, 80)}…</p>
        )}
        {showRating && user && (
          <div className="movie-card-rating">
            <span>Rate: </span>
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                className={`star ${currentRating >= s ? 'filled' : ''}`}
                onClick={() => handleRate(s)}
                disabled={submitting}
                aria-label={`${s} star`}
              >
                ★
              </button>
            ))}
          </div>
        )}
        {showWatchlist && user && !watchlistAdded && (
          <button
            type="button"
            className="movie-card-watchlist"
            onClick={handleWatchlist}
            disabled={submitting}
          >
            Add to watchlist
          </button>
        )}
        {watchlistAdded && <span className="movie-card-added">In watchlist</span>}
      </div>
    </div>
  );
}
