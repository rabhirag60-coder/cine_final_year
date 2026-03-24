import { Link } from 'react-router-dom';
import './About.css';

export default function Jobs() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Jobs</h1>
          <p className="about-lead">Join the CineSense team.</p>
          <p>
            We are a small team building a smart movie recommendation platform.
            If you're interested in roles in engineering, product, or content, reach out.
          </p>
          <div className="contact-block">
            <p><strong>Careers email</strong><br />jobs@cinesense.com</p>
          </div>
          <p className="about-muted">Include your resume and a short note about why you'd like to join.</p>
        </div>
      </div>
      <footer className="about-footer">
        <Link to="/about" className="about-footer-link">Back to About</Link>
        <span className="about-footer-credit">CineSense</span>
      </footer>
    </div>
  );
}
