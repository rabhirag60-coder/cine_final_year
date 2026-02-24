import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { request } from '../api/api';
import MovieCard from '../components/MovieCard';
import './Recommend.css';

const MOODS = [
  { id: 'happy', label: 'Happy' },
  { id: 'sad', label: 'Sad' },
  { id: 'excited', label: 'Excited' },
  { id: 'relaxed', label: 'Relaxed' },
  { id: 'romantic', label: 'Romantic' },
  { id: 'adventurous', label: 'Adventurous' },
  { id: 'thoughtful', label: 'Thoughtful' },
  { id: 'scared', label: 'Scared' },
];

export default function Recommend() {
  const { user } = useAuth();
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleGetRecommendations = async () => {
    if (!mood) return;
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const data = await request('/api/recommendations', {
        method: 'POST',
        body: JSON.stringify({ mood }),
      });
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to get recommendations');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="recommend">
        <p>Please log in to get recommendations.</p>
      </div>
    );
  }

  return (
    <div className="recommend">
      <h1>Get recommendations</h1>
      <p className="recommend-intro">Choose your mood and we&apos;ll suggest movies that match.</p>

      <div className="mood-grid">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`mood-btn ${mood === m.id ? 'active' : ''}`}
            onClick={() => setMood(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="recommend-submit"
        onClick={handleGetRecommendations}
        disabled={!mood || loading}
      >
        {loading ? 'Finding movies...' : 'Get recommendations'}
      </button>

      {error && <p className="recommend-error">{error}</p>}

      {result && (
        <section className="recommend-results">
          <h2>Recommended for &quot;{result.mood}&quot;</h2>
          <div className="movie-grid">
            {(result.recommendedMovies || []).map((movie) => (
              <MovieCard key={movie._id} movie={movie} showRating showWatchlist />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
