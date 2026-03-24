import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="layout">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <Link
          to={user ? (user.role === 'admin' || user.role === 'moderator' ? '/dashboard' : '/home') : '/'}
          className="sidebar-logo"
          title="CineSense"
        >
          <span className="sidebar-logo-icon">CS</span>
        </Link>
        <nav className="sidebar-nav">
          <NavLink
            to={!user ? '/' : user.role === 'user' ? '/home' : '/dashboard'}
            end={!user || user.role === 'user'}
            className="sidebar-link"
            title={user?.role === 'admin' || user?.role === 'moderator' ? 'Dashboard' : 'Home'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </NavLink>
          {(!user || user.role === 'user') && (
            <>
              <NavLink to="/discover" className="sidebar-link" title="Discover">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </NavLink>
              <NavLink to="/movies" className="sidebar-link" title="Movies">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/></svg>
              </NavLink>
            </>
          )}
          {user?.role === 'user' && (
            <>
              <NavLink to="/recommend" className="sidebar-link" title="Recommend">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>
              </NavLink>
              <NavLink to="/watchlist" className="sidebar-link" title="Watchlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
              </NavLink>
              <NavLink to="/history" className="sidebar-link" title="History">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </NavLink>
            </>
          )}
          <NavLink to="/community" className="sidebar-link" title="Community">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
          </NavLink>
          <NavLink to="/about" className="sidebar-link" title="About">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className="sidebar-link" title="Admin">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </NavLink>
          )}
          {user?.role === 'moderator' && (
            <NavLink to="/moderator" className="sidebar-link" title="Moderator">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </NavLink>
          )}
          {user && (
            <NavLink to="/profile" className="sidebar-link" title="Profile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </NavLink>
          )}
        </nav>
        {user && (
          <button type="button" className="sidebar-logout" onClick={handleLogout} title="Logout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="layout-content">
        {/* Top Bar */}
        <header className="topbar">
          <div className="topbar-search">
            <svg className="topbar-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input
              type="text"
              placeholder="Search movies..."
              className="topbar-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                const q = searchTerm.trim();
                if (!q) navigate('/movies');
                else navigate(`/movies?search=${encodeURIComponent(q)}`);
              }}
            />
            <select className="topbar-category">
              <option>All</option>
              <option>Movies</option>
              <option>TV Shows</option>
            </select>
          </div>
          <div className="topbar-actions">
            {user?.role === 'user' && (
              <Link to="/watchlist" className="topbar-bookmark" title="Watchlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
              </Link>
            )}
            {user ? (
              <Link to="/profile" className="topbar-account-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                {user.name}
              </Link>
            ) : (
              <Link to="/login" className="topbar-account-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Account
              </Link>
            )}
          </div>
        </header>
        <main className="layout-main">{children}</main>
      </div>
    </div>
  );
}
