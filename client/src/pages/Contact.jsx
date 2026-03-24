import { Link } from 'react-router-dom';
import './About.css';

export default function Contact() {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="about-content" style={{ width: '100%' }}>
          <h1>Contact Us</h1>
          <p className="about-lead">Get in touch with the CineSense team.</p>
          <div className="contact-block">
            <p><strong>Email</strong><br />support@cinesense.com</p>
            <p><strong>General inquiries</strong><br />hello@cinesense.com</p>
            <p><strong>Feedback &amp; suggestions</strong><br />feedback@cinesense.com</p>
          </div>
          <p className="about-muted">We aim to respond within 1–2 business days.</p>
        </div>
      </div>
      <footer className="about-footer">
        <Link to="/about" className="about-footer-link">Back to About</Link>
        <span className="about-footer-credit">CineSense</span>
      </footer>
    </div>
  );
}
