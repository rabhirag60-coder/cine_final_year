import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Recommend from './pages/Recommend';
import Watchlist from './pages/Watchlist';
import RecommendationsHistory from './pages/RecommendationsHistory';
import Movies from './pages/Movies';
import Discover from './pages/Discover';
import Community from './pages/Community';
import About from './pages/About';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import Jobs from './pages/Jobs';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Rewards from './pages/Rewards';
import Popcorn from './pages/Popcorn';
import MovieDetails from './pages/MovieDetails';
import MovieByTmdb from './pages/MovieByTmdb';
import Admin from './pages/Admin';
import Moderator from './pages/Moderator';
import './App.css';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recommend" element={<Recommend />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/history" element={<RecommendationsHistory />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/tmdb/:tmdbId" element={<MovieByTmdb />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/community" element={<Community />} />
        <Route path="/about" element={<About />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/popcorn" element={<Popcorn />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/moderator"
          element={
            <ProtectedRoute allowedRoles={['moderator']}>
              <Moderator />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
