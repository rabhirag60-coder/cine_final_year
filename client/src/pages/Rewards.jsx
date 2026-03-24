import { Link } from 'react-router-dom';
import './About.css';

export default function Rewards() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Rewards</h1>
          <p className="about-lead">Earn and enjoy rewards on CineSense.</p>
          <p>
            Stay tuned for our rewards program. We plan to reward active reviewers and engaged members
            with badges, early access to features, and more. Check back later or follow us for updates.
          </p>
          <p className="about-muted">Thank you for being part of the CineSense community.</p>
        </div>
      </div>
      <footer className="about-footer">
        <Link to="/about" className="about-footer-link">Back to About</Link>
        <span className="about-footer-credit">CineSense</span>
      </footer>
    </div>
  );
}
