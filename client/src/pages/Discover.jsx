import { useState, useEffect } from 'react';
import { request } from '../api/api';
import './Discover.css';

export default function Discover() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request('/api/tmdb/trending')
      .then((data) => setResults(data.results || []))
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="discover-page"><p>Loading...</p></div>;

  return (
    <div className="discover-page">
      <h1>Discover</h1>
      <p className="discover-intro">Trending movies this week (from TMDB).</p>
      {results.length === 0 ? (
        <p className="discover-empty">No results. Check that TMDB_API_KEY is set on the server.</p>
      ) : (
        <div className="discover-grid">
          {results.map((m) => (
            <div key={m.id} className="discover-card">
              {m.posterURL ? (
                <img src={m.posterURL} alt={m.title} />
              ) : (
                <div className="discover-no-poster">No poster</div>
              )}
              <div className="discover-card-body">
                <h3>{m.title}</h3>
                {m.releaseYear && <span>{m.releaseYear}</span>}
                {m.overview && <p>{m.overview.slice(0, 100)}…</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
