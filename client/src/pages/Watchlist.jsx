import { useState, useEffect } from 'react';
import { request } from '../api/api';
import MovieCard from '../components/MovieCard';
import { useAuth } from '../context/AuthContext';
import './Watchlist.css';

export default function Watchlist() {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    try {
      const data = await request('/api/users/me/watchlist');
      setList(Array.isArray(data) ? data : []);
    } catch {
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchWatchlist();
    else setLoading(false);
  }, [user]);

  const removeFromWatchlist = async (movieId) => {
    try {
      await request(`/api/users/me/watchlist/${movieId}`, { method: 'DELETE' });
      setList((prev) => prev.filter((m) => m._id !== movieId));
    } catch (e) {
      // ignore
    }
  };

  if (!user) {
    return (
      <div className="watchlist-page">
        <p>Please log in to view your watchlist.</p>
      </div>
    );
  }

  if (loading) return <div className="watchlist-page loading">Loading...</div>;

  return (
    <div className="watchlist-page">
      <h1>My Watchlist</h1>
      {list.length === 0 ? (
        <p className="watchlist-empty">No movies in your watchlist yet. Add some from recommendations!</p>
      ) : (
        <div className="movie-grid">
          {list.map((movie) => (
            <div key={movie._id} className="watchlist-card-wrap">
              <MovieCard movie={movie} showRating />
              <button
                type="button"
                className="watchlist-remove"
                onClick={() => removeFromWatchlist(movie._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
