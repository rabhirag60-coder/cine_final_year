const express = require('express');
const { protect, role } = require('../middleware/auth');
const User = require('../models/User');
const Movie = require('../models/Movie');
const Recommendation = require('../models/Recommendation');
const { fetchMovieById } = require('../services/tmdbService');

const router = express.Router();
router.use(protect);
router.use(role('admin'));

// GET /api/admin/analytics
router.get('/analytics', async (req, res) => {
  try {
    const [userCount, movieCount, recommendationCount] = await Promise.all([
      User.countDocuments(),
      Movie.countDocuments(),
      Recommendation.countDocuments(),
    ]);
    res.json({ userCount, movieCount, recommendationCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 }).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/admin/users/:id – update role and/or active status
router.put('/users/:id', async (req, res) => {
  try {
    const { role: newRole, isActive } = req.body;
    const update = {};
    if (newRole !== undefined) {
      const allowed = ['user', 'admin', 'moderator'];
      if (!allowed.includes(newRole)) {
        return res.status(400).json({ message: 'Provide role: user, admin, or moderator' });
      }
      update.role = newRole;
    }
    if (isActive !== undefined) {
      update.isActive = Boolean(isActive);
    }
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'Nothing to update' });
    }
    const user = await User.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true }
    ).select('-password').lean();
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/users/:id – permanently delete a user
router.delete('/users/:id', async (req, res) => {
  try {
    const targetId = req.params.id;
    if (req.user._id.toString() === targetId) {
      return res.status(400).json({ message: 'You cannot delete your own account' });
    }
    const user = await User.findByIdAndDelete(targetId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/admin/movies
router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ popularityScore: -1 }).lean();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/admin/movies
router.post('/movies', async (req, res) => {
  try {
    const { title, genre, language, releaseYear, posterURL, description, popularityScore, tmdbId } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });
    const movie = await Movie.create({
      title,
      genre: Array.isArray(genre) ? genre : [],
      language: language || '',
      releaseYear: releaseYear || null,
      posterURL: posterURL || '',
      description: description || '',
      popularityScore: Number(popularityScore) || 0,
      tmdbId: tmdbId || null,
    });
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/admin/movies/from-tmdb – add movie from TMDB by id
router.post('/movies/from-tmdb', async (req, res) => {
  try {
    const { tmdbId } = req.body;
    if (!tmdbId) return res.status(400).json({ message: 'Provide tmdbId' });
    const existing = await Movie.findOne({ tmdbId: Number(tmdbId) });
    if (existing) return res.status(400).json({ message: 'Movie already in database' });
    const mapped = await fetchMovieById(Number(tmdbId));
    const movie = await Movie.create(mapped);
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/movies/:id
router.delete('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json({ message: 'Movie deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
