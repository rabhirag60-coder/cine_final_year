import { useState, useEffect } from 'react';
import { request } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './Admin.css';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'users', label: 'Users' },
  { id: 'movies', label: 'Movies' },
];

export default function Admin() {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState('dashboard');
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [tmdbQuery, setTmdbQuery] = useState('');
  const [tmdbResults, setTmdbResults] = useState([]);
  const [tmdbSearching, setTmdbSearching] = useState(false);
  const [addingTmdbId, setAddingTmdbId] = useState(null);

  const fetchAnalytics = () => request('/api/admin/analytics').then(setAnalytics).catch(() => setAnalytics(null));
  const fetchUsers = () =>
    request('/api/admin/users')
      .then(setUsers)
      .catch(() => setUsers([]));
  const fetchMovies = () => request('/api/admin/movies').then(setMovies).catch(() => setMovies([]));

  useEffect(() => {
    setLoading(true);
    setError('');
    if (tab === 'dashboard') fetchAnalytics().finally(() => setLoading(false));
    else if (tab === 'users') fetchUsers().finally(() => setLoading(false));
    else if (tab === 'movies') fetchMovies().finally(() => setLoading(false));
  }, [tab]);

  const handleRoleChange = async (userId, newRole) => {
    setError('');
    try {
      await request(`/api/admin/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({ role: newRole }),
      });
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      setMessage('Role updated');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Update failed');
    }
  };

  const handleToggleActive = async (userId, current) => {
    setError('');
    try {
      const updated = await request(`/api/admin/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !current }),
      });
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, isActive: updated.isActive } : u)));
      setMessage(updated.isActive ? 'User activated' : 'User deactivated');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Update failed');
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Permanently delete user "${userName}"? This cannot be undone.`)) return;
    setError('');
    try {
      await request(`/api/admin/users/${userId}`, { method: 'DELETE' });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setMessage('User deleted');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();
    setError('');
    const form = e.target;
    const payload = {
      title: form.title.value.trim(),
      genre: form.genre.value ? form.genre.value.split(',').map((s) => s.trim()).filter(Boolean) : [],
      language: form.language.value.trim() || '',
      releaseYear: form.releaseYear.value ? Number(form.releaseYear.value) : null,
      posterURL: form.posterURL.value.trim() || '',
      description: form.description.value.trim() || '',
      popularityScore: form.popularityScore.value ? Number(form.popularityScore.value) : 0,
    };
    if (!payload.title) {
      setError('Title is required');
      return;
    }
    setLoading(true);
    try {
      await request('/api/admin/movies', { method: 'POST', body: JSON.stringify(payload) });
      form.reset();
      fetchMovies();
      setMessage('Movie added');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Add failed');
    } finally {
      setLoading(false);
    }
  };

  const handleTmdbSearch = async (e) => {
    e?.preventDefault();
    const q = tmdbQuery.trim();
    if (!q) return;
    setTmdbSearching(true);
    setError('');
    setTmdbResults([]);
    try {
      const data = await request(`/api/tmdb/search?query=${encodeURIComponent(q)}`);
      setTmdbResults(data.results || []);
    } catch (err) {
      setError(err.message || 'TMDB search failed');
    } finally {
      setTmdbSearching(false);
    }
  };

  const handleAddFromTmdb = async (tmdbId) => {
    setError('');
    setAddingTmdbId(tmdbId);
    try {
      await request('/api/admin/movies/from-tmdb', {
        method: 'POST',
        body: JSON.stringify({ tmdbId }),
      });
      setTmdbResults((prev) => prev.filter((m) => m.id !== tmdbId));
      fetchMovies();
      setMessage('Movie added from TMDB');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Add failed');
    } finally {
      setAddingTmdbId(null);
    }
  };

  const handleDeleteMovie = async (movieId) => {
    if (!window.confirm('Delete this movie?')) return;
    setError('');
    try {
      await request(`/api/admin/movies/${movieId}`, { method: 'DELETE' });
      setMovies((prev) => prev.filter((m) => m._id !== movieId));
      setMessage('Movie deleted');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin</h1>
      <nav className="admin-tabs">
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

      {message && <p className="admin-message">{message}</p>}
      {error && <p className="admin-error">{error}</p>}

      {tab === 'dashboard' && (
        <section className="admin-dashboard">
          {loading ? (
            <p>Loading...</p>
          ) : analytics ? (
            <div className="admin-stats">
              <div className="admin-stat">
                <span className="admin-stat-value">{analytics.userCount}</span>
                <span className="admin-stat-label">Users</span>
              </div>
              <div className="admin-stat">
                <span className="admin-stat-value">{analytics.movieCount}</span>
                <span className="admin-stat-label">Movies</span>
              </div>
              <div className="admin-stat">
                <span className="admin-stat-value">{analytics.recommendationCount}</span>
                <span className="admin-stat-label">Recommendations</span>
              </div>
            </div>
          ) : (
            <p>Could not load analytics.</p>
          )}
        </section>
      )}

      {tab === 'users' && (
        <section className="admin-users">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>{u.isActive === false ? 'Inactive' : 'Active'}</td>
                      <td>
                        <div className="admin-user-actions">
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u._id, e.target.value)}
                          >
                            <option value="user">user</option>
                            <option value="moderator">moderator</option>
                            <option value="admin">admin</option>
                          </select>
                          <button
                            type="button"
                            className="admin-deactivate-btn"
                            onClick={() => handleToggleActive(u._id, u.isActive !== false)}
                          >
                            {u.isActive === false ? 'Activate' : 'Deactivate'}
                          </button>
                          <button
                            type="button"
                            className="admin-delete-user-btn"
                            onClick={() => handleDeleteUser(u._id, u.name)}
                            disabled={currentUser?._id === u._id}
                            title={currentUser?._id === u._id ? 'Cannot delete your own account' : 'Delete user permanently'}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <p className="admin-empty">No users.</p>}
            </div>
          )}
        </section>
      )}

      {tab === 'movies' && (
        <section className="admin-movies">
          <div className="admin-tmdb-section">
            <h2>Add from TMDB</h2>
            <form onSubmit={handleTmdbSearch} className="admin-tmdb-search">
              <input
                type="text"
                placeholder="Search movie by title..."
                value={tmdbQuery}
                onChange={(e) => setTmdbQuery(e.target.value)}
              />
              <button type="submit" disabled={tmdbSearching}>
                {tmdbSearching ? 'Searching...' : 'Search'}
              </button>
            </form>
            {tmdbResults.length > 0 && (
              <div className="admin-tmdb-results">
                {tmdbResults.map((m) => (
                  <div key={m.id} className="admin-tmdb-card">
                    {m.posterURL ? (
                      <img src={m.posterURL} alt="" />
                    ) : (
                      <div className="admin-tmdb-no-poster">No poster</div>
                    )}
                    <div className="admin-tmdb-card-body">
                      <strong>{m.title}</strong>
                      {m.releaseYear && <span>{m.releaseYear}</span>}
                      <button
                        type="button"
                        className="admin-add-tmdb-btn"
                        onClick={() => handleAddFromTmdb(m.id)}
                        disabled={addingTmdbId !== null}
                      >
                        {addingTmdbId === m.id ? 'Adding...' : 'Add to DB'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form className="admin-movie-form" onSubmit={handleAddMovie}>
            <h2>Add movie</h2>
            <label>Title * <input name="title" required /></label>
            <label>Genre (comma-separated) <input name="genre" placeholder="Drama, Comedy" /></label>
            <label>Language <input name="language" /></label>
            <label>Release year <input name="releaseYear" type="number" placeholder="2020" /></label>
            <label>Poster URL <input name="posterURL" placeholder="https://..." /></label>
            <label>Description <textarea name="description" rows={2} /></label>
            <label>Popularity (0–100) <input name="popularityScore" type="number" min={0} max={100} placeholder="50" /></label>
            <button type="submit" disabled={loading}>Add movie</button>
          </form>

          <h2>All movies</h2>
          {loading && !movies.length ? (
            <p>Loading...</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Poster</th>
                    <th>Title</th>
                    <th>Genre</th>
                    <th>Year</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {movies.map((m) => (
                    <tr key={m._id}>
                      <td>
                        {m.posterURL ? (
                          <img src={m.posterURL} alt="" className="admin-movie-poster" />
                        ) : (
                          <span className="admin-no-poster">—</span>
                        )}
                      </td>
                      <td>{m.title}</td>
                      <td>{(m.genre || []).join(', ') || '—'}</td>
                      <td>{m.releaseYear || '—'}</td>
                      <td>
                        <button type="button" className="admin-delete-btn" onClick={() => handleDeleteMovie(m._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {movies.length === 0 && <p className="admin-empty">No movies. Add one above or run seed script.</p>}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
