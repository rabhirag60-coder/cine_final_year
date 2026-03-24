import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { request } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './MovieCard.css';

export default function MovieCard({ movie, showRating = false, showWatchlist = false }) {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [watchlistAdded, setWatchlistAdded] = useState(false);

  const currentRating = rating ?? (user?.ratings && user.ratings[movie._id]) ?? 0;
  const popularity = movie.popularityScore || 0;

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
    <div
      className="movie-card"
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/movie/${movie._id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/movie/${movie._id}`);
      }}
    >
      <div className="movie-card-poster">
        {movie.posterURL ? (
          <img src={movie.posterURL} alt={movie.title} />
        ) : (
          <div className="movie-card-placeholder">No poster</div>
        )}
      </div>
      <div className="movie-card-body">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div className="movie-card-meta">
          {movie.releaseYear && <span className="movie-card-year">{movie.releaseYear}</span>}
          <span className="movie-card-type">Movie</span>
        </div>
        {/* Rating badges */}
        <div className="movie-card-badges">
          <span className="badge badge-imdb" title="IMDb">
            <span className="badge-icon">★</span> {(popularity / 10).toFixed(1)}
          </span>
          <span className="badge badge-rt" title="Rating">
            <span className="badge-icon">♥</span> {Math.round(popularity * 0.8) / 10}
          </span>
          <span className="badge badge-mc" title="Score">
            <span className="badge-icon">◆</span> {Math.round(popularity * 0.75)}
          </span>
        </div>
        {showRating && user && (
          <div className="movie-card-rating">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                className={`star ${currentRating >= s ? 'filled' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRate(s);
                }}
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
            onClick={(e) => {
              e.stopPropagation();
              handleWatchlist();
            }}
            disabled={submitting}
          >
            + Watchlist
          </button>
        )}
        {watchlistAdded && <span className="movie-card-added">✓ In watchlist</span>}
        <div className="movie-card-cta">
          {currentRating > 0 ? 'View All Reviews →' : 'Write the first Review →'}
        </div>
      </div>
    </div>
  );
}
