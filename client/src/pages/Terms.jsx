import { Link } from 'react-router-dom';
import './About.css';

export default function Terms() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Terms of Service</h1>
          <p className="about-lead">Terms governing your use of CineSense.</p>
          <div className="privacy-block">
            <h3>Acceptance</h3>
            <p>By using CineSense you agree to these terms. If you do not agree, please do not use the service.</p>
            <h3>Use of the service</h3>
            <p>You may use CineSense for personal, non-commercial use. Do not abuse the platform, spam reviews, or attempt to access other users&apos; accounts or data.</p>
            <h3>Content</h3>
            <p>You are responsible for your reviews and profile content. We may remove content that violates our guidelines or applicable law.</p>
            <h3>Changes</h3>
            <p>We may update these terms from time to time. Continued use after changes constitutes acceptance.</p>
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
