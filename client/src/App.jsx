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
        <Route path="/discover" element={<Discover />} />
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
