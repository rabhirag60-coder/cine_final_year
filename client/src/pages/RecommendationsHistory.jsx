import { useState, useEffect } from 'react';
import { request } from '../api/api';
import MovieCard from '../components/MovieCard';
import { useAuth } from '../context/AuthContext';
import './RecommendationsHistory.css';

export default function RecommendationsHistory() {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (user) {
      request('/api/recommendations')
        .then(setList)
        .catch(() => setList([]))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="history-page">
        <p>Please log in to view your recommendation history.</p>
      </div>
    );
  }

  if (loading) return <div className="history-page loading">Loading...</div>;

  return (
    <div className="history-page">
      <h1>Recommendation history</h1>
      {list.length === 0 ? (
        <p className="history-empty">No recommendations yet. Get some from the Recommend page!</p>
      ) : (
        <ul className="history-list">
          {list.map((rec) => (
            <li key={rec._id} className="history-item">
              <button
                type="button"
                className="history-header"
                onClick={() => setExpandedId(expandedId === rec._id ? null : rec._id)}
              >
                <span className="history-mood">{rec.mood}</span>
                <span className="history-date">
                  {new Date(rec.createdAt).toLocaleDateString()}
                </span>
                <span className="history-toggle">{expandedId === rec._id ? '▼' : '▶'}</span>
              </button>
              {expandedId === rec._id && rec.recommendedMovies?.length > 0 && (
                <div className="history-movies movie-grid">
                  {rec.recommendedMovies.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} showRating showWatchlist />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
