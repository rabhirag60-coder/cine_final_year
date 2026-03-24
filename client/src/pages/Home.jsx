import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { request } from '../api/api';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import './Home.css';

function ScrollRow({ title, emoji, linkTo, children }) {
  return (
    <section className="home-section">
      <div className="home-section-header">
        <h2>{emoji} {title}</h2>
        {linkTo && (
          <Link to={linkTo} className="home-view-all">
            View All <span>&rarr;</span>
          </Link>
        )}
      </div>
      <div className="home-scroll-row">
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const { user } = useAuth();
  const [trending, setTrending] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      request('/api/tmdb/trending').then((d) => d.results || []).catch(() => []),
      request('/api/movies').catch(() => []),
    ])
      .then(([tmdb, movies]) => {
        setTrending(tmdb.slice(0, 8));
        // Split local movies into "now playing" and "upcoming" by release year
        const sorted = [...(Array.isArray(movies) ? movies : [])].sort(
          (a, b) => (b.releaseYear || 0) - (a.releaseYear || 0)
        );
        setNowPlaying(sorted.slice(0, 8));
        setUpcoming(sorted.slice(8, 16));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="home"><p className="home-loading">Loading...</p></div>;
  }

  return (
    <div className="home">
      {/* Trending */}
      {trending.length > 0 && (
        <ScrollRow title="Trending" emoji="🔥" linkTo="/discover">
          {trending.map((m) => (
            <Link key={m.id} to={`/movie/tmdb/${m.id}`} className="home-card-wrap">
              <div className="movie-card">
                <div className="movie-card-poster">
                  {m.posterURL ? (
                    <img src={m.posterURL} alt={m.title} />
                  ) : (
                    <div className="movie-card-placeholder">No poster</div>
                  )}
                </div>
                <div className="movie-card-body">
                  <h3 className="movie-card-title">{m.title}</h3>
                  <div className="movie-card-meta">
                    {m.releaseYear && <span className="movie-card-year">{m.releaseYear}</span>}
                    <span className="movie-card-type">Movie</span>
                  </div>
                  <div className="movie-card-badges">
                    <span className="badge badge-imdb">★ {(m.vote_average || 7).toFixed(1)}</span>
                  </div>
                  <div className="movie-card-cta">View All Reviews →</div>
                </div>
              </div>
            </Link>
          ))}
        </ScrollRow>
      )}

      {/* Now Playing */}
      {nowPlaying.length > 0 && (
        <ScrollRow title="Now Playing" emoji="🎬" linkTo="/movies">
          {nowPlaying.map((movie) => (
            <div key={movie._id} className="home-card-wrap">
              <MovieCard movie={movie} showRating={!!user} showWatchlist={!!user} />
            </div>
          ))}
        </ScrollRow>
      )}

      {/* Popular Reviews This Week */}
      <section className="home-section">
        <div className="home-section-header">
          <h2>⭐ Popular Reviews This Week</h2>
          <Link to="/community" className="home-view-all">View All <span>&rarr;</span></Link>
        </div>
        <div className="home-scroll-row">
          {nowPlaying.slice(0, 4).map((movie) => (
            <div key={movie._id} className="home-review-card">
              <div className="home-review-poster">
                {movie.posterURL ? (
                  <img src={movie.posterURL} alt={movie.title} />
                ) : (
                  <div className="movie-card-placeholder">No poster</div>
                )}
              </div>
              <div className="home-review-body">
                <div className="home-review-user">
                  <div className="home-review-avatar">U</div>
                  <div>
                    <span className="home-review-name">CineSense User</span>
                    <span className="home-review-date">Mar 10, 2026</span>
                  </div>
                </div>
                <h4>{movie.title}</h4>
                <p className="home-review-text">
                  {movie.description ? movie.description.slice(0, 100) + '...' : 'Great movie, highly recommend!'}
                </p>
                <div className="home-review-stats">
                  <span>❤ 12 Like</span>
                  <span>💬 3 Comment</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <ScrollRow title="Upcoming" emoji="🌟" linkTo="/movies">
          {upcoming.map((movie) => (
            <div key={movie._id} className="home-card-wrap">
              <MovieCard movie={movie} showRating={!!user} showWatchlist={!!user} />
            </div>
          ))}
        </ScrollRow>
      )}

      {/* Welcome CTA for non-logged-in users */}
      {!user && (
        <div className="home-welcome-card">
          <h2>Welcome to CineSense</h2>
          <p>Smart movie recommendations based on your mood and taste.</p>
          <div className="home-welcome-actions">
            <Link to="/register" className="home-btn-primary">Get Started</Link>
            <Link to="/login" className="home-btn-secondary">Login</Link>
          </div>
        </div>
      )}
    </div>
  );
}
