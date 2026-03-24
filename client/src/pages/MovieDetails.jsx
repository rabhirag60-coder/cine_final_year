import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { request } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './MovieDetails.css';

export default function MovieDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setError('');
    setLoading(true);
    try {
      const m = await request(`/api/movies/${id}`);
      setMovie(m);
      const r = await request(`/api/reviews/movie/${id}`);
      setReviews(Array.isArray(r) ? r : []);
    } catch (e) {
      setError(e.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await request('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({ movieId: id, rating: Number(rating), comment }),
      });
      setComment('');
      const r = await request(`/api/reviews/movie/${id}`);
      setReviews(Array.isArray(r) ? r : []);
    } catch (e2) {
      setError(e2.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return <p>Movie not found.</p>;

  return (
    <div className="movie-details-page">
      <h1>{movie.title}</h1>
      {movie.posterURL ? <img src={movie.posterURL} alt={movie.title} /> : null}
      <div className="movie-details-meta">
        <p><strong>Genre:</strong> {(movie.genre || []).join(', ') || '—'}</p>
        <p><strong>Language:</strong> {movie.language || '—'}</p>
        <p><strong>Release year:</strong> {movie.releaseYear || '—'}</p>
        <p><strong>Description:</strong> {movie.description || '—'}</p>
      </div>

      <hr className="movie-details-divider" />

      <h2 className="movie-details-reviews-heading">Reviews</h2>

      {user ? (
        <form className="movie-details-review-form" onSubmit={submitReview}>
          <div className="form-row">
            <label>Rating (1–5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label>Comment</label>
            <textarea
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts..."
              required
            />
          </div>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit review'}
          </button>
        </form>
      ) : (
        <p className="movie-details-login-prompt">Log in to write a review.</p>
      )}

      {reviews.length === 0 ? (
        <p className="movie-details-no-reviews">No reviews yet.</p>
      ) : (
        <ul className="movie-details-review-list">
          {reviews.map((r) => (
            <li key={r._id} className="movie-details-review-item">
              <div className="movie-details-review-header">
                <span className="movie-details-review-author">{r.user?.name || 'User'}</span>
                <span className="movie-details-review-rating">★ {r.rating}/5</span>
              </div>
              <p className="movie-details-review-comment">{r.comment}</p>
              <span className="movie-details-review-date">{new Date(r.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

