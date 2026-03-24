import { Link } from 'react-router-dom';
import './About.css';

export default function Popcorn() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Popcorn 🍿</h1>
          <p className="about-lead">Our little corner for fun and movie culture.</p>
          <p>
            Popcorn is where we share movie trivia, watch-along ideas, and community highlights.
            Grab some snacks and explore—more coming soon.
          </p>
          <p className="about-muted">Enjoy the show!</p>
        </div>
      </div>
      <footer className="about-footer">
        <Link to="/about" className="about-footer-link">Back to About</Link>
        <span className="about-footer-credit">CineSense</span>
      </footer>
    </div>
  );
}
