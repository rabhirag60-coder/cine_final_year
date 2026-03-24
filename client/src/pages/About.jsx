import { Link } from 'react-router-dom';
import './About.css';

const STATS = [
  { icon: '🎬', label: 'Movies', value: 'Over 60K' },
  { icon: '📺', label: 'TV Shows', value: 'Over 160K' },
  { icon: '👥', label: 'Members', value: 'Over 60K' },
  { icon: '⭐', label: 'Reviews', value: 'Over 16K' },
  { icon: '📋', label: 'Lists', value: 'Over 6K' },
];

const FOOTER_LINK_ITEMS = [
  { label: 'About', to: '/about' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Rewards', to: '/rewards' },
  { label: 'Popcorn 🍿', to: '/popcorn' },
];

export default function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content">
          <h1>About Us</h1>
          <p>
            CineSense is an innovative online platform catering to movie and series enthusiasts.
            It distinguishes itself from other databases by emphasizing shared interests and tastes.
            Users can follow critics who align with their preferences and access reviews in various formats.
            CineSense enables content curation using over 30 parameters, providing comprehensive insights.
          </p>
          <p>
            CineSense supports critics through a subscription-based model, allowing them to set fees
            and earn income. The platform offers personalized recommendations and enhances the
            movie-watching experience. It invites movie lovers and critics to join its community,
            revolutionizing content discovery.
          </p>
        </div>
        <div className="about-illustration">
          <div className="about-film-reel">
            <div className="reel-circle">
              <div className="reel-hole"></div>
              <div className="reel-hole"></div>
              <div className="reel-hole"></div>
              <div className="reel-hole"></div>
            </div>
            <div className="reel-strip"></div>
          </div>
        </div>
      </div>

      <div className="about-stats">
        {STATS.map((stat) => (
          <div key={stat.label} className="about-stat-item">
            <span className="about-stat-icon">{stat.icon}</span>
            <div className="about-stat-text">
              <span className="about-stat-value">{stat.value}</span>
              <span className="about-stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <footer className="about-footer">
        <div className="about-footer-links">
          {FOOTER_LINK_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className="about-footer-link">{item.label}</Link>
          ))}
        </div>
        <span className="about-footer-credit">Developed with ❤ by CineSense Team</span>
      </footer>
    </div>
  );
}
