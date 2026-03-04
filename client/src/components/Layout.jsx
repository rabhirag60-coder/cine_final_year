import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-logo">CineSense</Link>
        <nav className="layout-nav">
          <Link to="/">Home</Link>
          <Link to="/discover">Discover</Link>
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <Link to="/recommend">Recommend</Link>
              <Link to="/watchlist">Watchlist</Link>
              <Link to="/history">History</Link>
              <Link to="/movies">Movies</Link>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              {user.role === 'moderator' && <Link to="/moderator">Moderator</Link>}
              <span className="layout-user">{user.name}</span>
              <button type="button" className="layout-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </header>
      <main className="layout-main">{children}</main>
    </div>
  );
}
