import { Link } from 'react-router-dom';
import './About.css';

export default function Privacy() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Privacy Policy</h1>
          <p className="about-lead">How CineSense handles your information.</p>
          <div className="privacy-block">
            <h3>Information we collect</h3>
            <p>We store your account details (name, email, hashed password), preferences, watchlist, ratings, and reviews to provide recommendations and personalize your experience.</p>
            <h3>How we use it</h3>
            <p>Your data is used to power recommendations, show your reviews, and improve the service. We do not sell your personal information.</p>
            <h3>Security</h3>
            <p>Passwords are hashed. We use industry-standard practices to protect your data.</p>
            <h3>Your choices</h3>
            <p>You can update your profile, delete your watchlist items, and edit or remove your reviews from your account and movie pages.</p>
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
