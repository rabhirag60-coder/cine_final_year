import { useState, useEffect } from 'react';
import { request } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './Community.css';

function mapRecommendationsToFeed(data, userName) {
  return data.flatMap((rec) =>
    (rec.recommendedMovies || []).map((movie) => ({
      id: `${rec._id}-${movie._id}`,
      userName: rec.user?.name || userName || 'CineSense User',
      mood: rec.mood,
      date: rec.createdAt,
      movie,
      text: movie?.description
        ? movie.description.slice(0, 150) + '...'
        : `A great pick for a ${rec.mood} mood. Highly recommended!`,
      rating: Math.floor(Math.random() * 2) + 4,
      likes: Math.floor(Math.random() * 200) + 10,
      comments: Math.floor(Math.random() * 50) + 1,
    }))
  ).slice(0, 15);
}

function mapActivityToFeed(data) {
  return (data || []).map((r) => ({
    id: r._id,
    userName: r.user?.name || 'User',
    mood: null,
    date: r.createdAt,
    movie: r.movie ? { _id: r.movie._id, title: r.movie.title, posterURL: r.movie.posterURL } : null,
    text: r.comment || '',
    rating: r.rating || 0,
    likes: 0,
    comments: 0,
  }));
}

export default function Community() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('your');

  useEffect(() => {
    setLoading(true);
    if (filter === 'friends') {
      request('/api/reviews/activity')
        .then((data) => setReviews(mapActivityToFeed(Array.isArray(data) ? data : [])))
        .catch(() => setReviews([]))
        .finally(() => setLoading(false));
      return;
    }
    if (user) {
      request('/api/recommendations')
        .then((data) => setReviews(mapRecommendationsToFeed(Array.isArray(data) ? data : [], user.name)))
        .catch(() => setReviews([]))
        .finally(() => setLoading(false));
      return;
    }
    request('/api/tmdb/trending')
      .then((data) => {
        const results = data?.results || [];
        setReviews(results.slice(0, 10).map((m) => ({
          id: m.id,
          userName: 'CineSense User',
          mood: 'excited',
          date: new Date().toISOString(),
          movie: m,
          text: m.overview ? m.overview.slice(0, 150) + '...' : 'Great movie!',
          rating: Math.round((m.vote_average || 7) / 2),
          likes: Math.floor(Math.random() * 200) + 10,
          comments: Math.floor(Math.random() * 50) + 1,
        })));
      })
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, [user, filter]);

  const popularUsers = [
    { name: 'Emma Movie', initial: 'E' },
    { name: 'Johnny Film', initial: 'J' },
    { name: 'Sarah Odin', initial: 'S' },
    { name: user?.name || 'Guest', initial: (user?.name || 'G')[0].toUpperCase() },
  ];

  if (loading) {
    return <div className="community-page"><p>Loading...</p></div>;
  }

  return (
    <div className="community-page">
      <div className="community-main">
        <h1>Our Community</h1>
        <div className="community-feed">
          {reviews.length === 0 ? (
            <p className="community-empty">No reviews yet. Be the first to share your thoughts!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="community-review">
                <div className="community-review-left">
                  <div className="community-avatar">
                    {review.userName[0].toUpperCase()}
                  </div>
                </div>
                <div className="community-review-content">
                  <div className="community-review-header">
                    <span className="community-review-user">
                      <strong>{review.userName}</strong> reviewed{' '}
                      <strong>{review.movie?.title ?? review.movie?.name ?? 'a movie'}</strong>
                    </span>
                    <span className="community-review-time">
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="community-review-body-row">
                    {review.movie?.posterURL && (
                      <img
                        src={review.movie.posterURL}
                        alt=""
                        className="community-review-poster"
                      />
                    )}
                    <div className="community-review-text-wrap">
                      <div className="community-stars">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <span
                            key={s}
                            className={`community-star ${s <= review.rating ? 'filled' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="community-review-text">{review.text}</p>
                    </div>
                  </div>
                  <div className="community-review-actions">
                    <span>❤ {review.likes} Like</span>
                    <span>💬 {review.comments} Comment</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <aside className="community-sidebar">
        <div className="community-filter">
          <h3>Filter By</h3>
          <label className="community-radio">
            <input
              type="radio"
              name="filter"
              value="your"
              checked={filter === 'your'}
              onChange={() => setFilter('your')}
            />
            Your Activity
          </label>
          <label className="community-radio">
            <input
              type="radio"
              name="filter"
              value="friends"
              checked={filter === 'friends'}
              onChange={() => setFilter('friends')}
            />
            Friends Activity
          </label>
        </div>
        <div className="community-popular">
          <h3>Popular This Week</h3>
          {popularUsers.map((u, i) => (
            <div key={i} className="community-popular-user">
              <div className="community-avatar-sm">{u.initial}</div>
              <span>{u.name}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="community-user-icon">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
