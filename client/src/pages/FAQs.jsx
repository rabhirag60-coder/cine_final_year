import { Link } from 'react-router-dom';
import './About.css';

const FAQ_ITEMS = [
  {
    q: 'How do I get movie recommendations?',
    a: 'Sign in and go to Recommend. Choose your mood (e.g. Action, Comedy) and we\'ll suggest movies from our catalog.',
  },
  {
    q: 'Can I save movies to watch later?',
    a: 'Yes. Add movies to your Watchlist from the movie card or movie detail page. Find them under Watchlist in the menu.',
  },
  {
    q: 'How do I write a review?',
    a: 'Open any movie page, scroll to the reviews section, and submit your rating (1–5 stars) and comment. One review per movie.',
  },
  {
    q: 'Where does the movie data come from?',
    a: 'We use our own catalog and integrate with TMDB for trending and discovery. Admins can add movies from TMDB.',
  },
  {
    q: 'What are the different user roles?',
    a: 'Users browse, get recommendations, and write reviews. Moderators can view recommendation logs and ratings. Admins manage users, movies, and analytics.',
  },
];

export default function FAQs() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>FAQs</h1>
          <p className="about-lead">Frequently asked questions about CineSense.</p>
          <div className="faq-list">
            {FAQ_ITEMS.map((faq, i) => (
              <div key={i} className="faq-item">
                <h3 className="faq-question">{faq.q}</h3>
                <p className="faq-answer">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <footer className="about-footer">
        <Link to="/about" className="about-footer-link">Back to About</Link>
        <span className="about-footer-credit">CineSense</span>
      </footer>
    </div>
  );
}
