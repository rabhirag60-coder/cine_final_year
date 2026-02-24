import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      <h1>Welcome to CineSense</h1>
      <p className="home-tagline">Smart movie recommendations based on your mood and taste.</p>
      {user ? (
        <p className="home-welcome">
          Hello, {user.name}. <Link to="/recommend">Choose your mood</Link> and get recommendations.
        </p>
      ) : (
        <p className="home-cta">
          <Link to="/register">Register</Link> or <Link to="/login">Login</Link> to get started.
        </p>
      )}
    </div>
  );
}
