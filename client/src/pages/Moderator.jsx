import { useState, useEffect, Fragment } from 'react';
import { request } from '../api/api';
import './Moderator.css';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'logs', label: 'Recommendation logs' },
  { id: 'ratings', label: 'All ratings' },
  { id: 'reviews', label: 'All reviews' },
];

export default function Moderator() {
  const [tab, setTab] = useState('dashboard');
  const [analytics, setAnalytics] = useState(null);
  const [logs, setLogs] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [expandedLogId, setExpandedLogId] = useState(null);

  const fetchAnalytics = () =>
    request('/api/moderator/analytics')
      .then(setAnalytics)
      .catch((e) => {
        setError(e.message || 'Failed to load analytics');
        setAnalytics(null);
      });

  const fetchLogs = () =>
    request('/api/moderator/recommendations')
      .then(setLogs)
      .catch((e) => {
        setError(e.message || 'Failed to load recommendation logs');
        setLogs([]);
      });

  const fetchRatings = () =>
    request('/api/moderator/ratings')
      .then(setRatings)
      .catch((e) => {
        setError(e.message || 'Failed to load ratings');
        setRatings([]);
      });

  const fetchReviews = () =>
    request('/api/moderator/reviews')
      .then(setReviews)
      .catch((e) => {
        setError(e.message || 'Failed to load reviews');
        setReviews([]);
      });

  useEffect(() => {
    setLoading(true);
    setError('');
    if (tab === 'dashboard') fetchAnalytics().finally(() => setLoading(false));
    else if (tab === 'logs') fetchLogs().finally(() => setLoading(false));
    else if (tab === 'ratings') fetchRatings().finally(() => setLoading(false));
    else if (tab === 'reviews') fetchReviews().finally(() => setLoading(false));
  }, [tab]);

  const handleRemoveRatingOrReview = async (userId, movieId) => {
    if (!window.confirm('Remove this rating and review?')) return;
    setError('');
    try {
      await request('/api/moderator/ratings', {
        method: 'DELETE',
        body: JSON.stringify({ userId, movieId }),
      });
      setRatings((prev) => prev.filter((r) => r.userId !== userId || r.movieId !== movieId));
      setReviews((prev) => prev.filter((r) => r.userId !== userId || r.movieId !== movieId));
      setMessage('Rating/review removed');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Remove failed');
    }
  };

  return (
    <div className="moderator-page">
      <h1>Moderator</h1>
      <nav className="moderator-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={tab === t.id ? 'active' : ''}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {message && <p className="moderator-message">{message}</p>}
      {error && <p className="moderator-error">{error}</p>}

      {tab === 'dashboard' && (
        <section className="moderator-dashboard">
          {loading ? (
            <p>Loading...</p>
          ) : analytics ? (
            <div className="moderator-stats">
              <div className="moderator-stat">
                <span className="moderator-stat-value">{analytics.totalRecommendations}</span>
                <span className="moderator-stat-label">Total recommendations</span>
              </div>
              <div className="moderator-stat">
                <span className="moderator-stat-value">{analytics.totalRatings}</span>
                <span className="moderator-stat-label">Total ratings</span>
              </div>
              {analytics.byMood && Object.keys(analytics.byMood).length > 0 && (
                <div className="moderator-mood-breakdown">
                  <h3>By mood</h3>
                  <ul>
                    {Object.entries(analytics.byMood).map(([mood, count]) => (
                      <li key={mood}>
                        <span className="mood-name">{mood}</span>
                        <span className="mood-count">{count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <p>Could not load analytics.</p>
          )}
        </section>
      )}

      {tab === 'logs' && (
        <section className="moderator-logs">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="moderator-table-wrap">
              <table className="moderator-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Mood</th>
                    <th>Date</th>
                    <th>Movies</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((rec) => (
                    <Fragment key={rec._id}>
                      <tr>
                        <td>
                          {rec.user?.name} ({rec.user?.email})
                        </td>
                        <td>{rec.mood}</td>
                        <td>{new Date(rec.createdAt).toLocaleString()}</td>
                        <td>{(rec.recommendedMovies || []).length}</td>
                        <td>
                          <button
                            type="button"
                            className="moderator-expand-btn"
                            onClick={() => setExpandedLogId(expandedLogId === rec._id ? null : rec._id)}
                          >
                            {expandedLogId === rec._id ? 'Hide' : 'Show'}
                          </button>
                        </td>
                      </tr>
                      {expandedLogId === rec._id && rec.recommendedMovies?.length > 0 && (
                        <tr>
                          <td colSpan={5} className="moderator-detail-cell">
                            <div className="moderator-movie-list">
                              {(rec.recommendedMovies || []).map((m) => (
                                <span key={m._id} className="moderator-movie-pill">
                                  {m.title}
                                  {m.releaseYear ? ` (${m.releaseYear})` : ''}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
              {logs.length === 0 && <p className="moderator-empty">No recommendation logs yet.</p>}
            </div>
          )}
        </section>
      )}

      {tab === 'ratings' && (
        <section className="moderator-ratings">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="moderator-table-wrap">
              <table className="moderator-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Movie</th>
                    <th>Score</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.map((r) => (
                    <tr key={`${r.userId}-${r.movieId}`}>
                      <td>{r.userName} ({r.userEmail})</td>
                      <td>{r.movieTitle}</td>
                      <td>{r.score} / 5</td>
                      <td>
                        <button
                          type="button"
                          className="moderator-remove-btn"
                          onClick={() => handleRemoveRatingOrReview(r.userId, r.movieId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {ratings.length === 0 && <p className="moderator-empty">No ratings yet.</p>}
            </div>
          )}
        </section>
      )}

      {tab === 'reviews' && (
        <section className="moderator-reviews">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="moderator-table-wrap">
              <table className="moderator-table moderator-table-reviews">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Movie</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((r) => (
                    <tr key={r._id}>
                      <td>{r.userName} ({r.userEmail})</td>
                      <td>{r.movieTitle}</td>
                      <td>{r.rating} / 5</td>
                      <td className="moderator-comment-cell">{r.comment || '—'}</td>
                      <td>{r.createdAt ? new Date(r.createdAt).toLocaleString() : '—'}</td>
                      <td>
                        <button
                          type="button"
                          className="moderator-remove-btn"
                          onClick={() => handleRemoveRatingOrReview(r.userId, r.movieId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {reviews.length === 0 && <p className="moderator-empty">No reviews yet.</p>}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
