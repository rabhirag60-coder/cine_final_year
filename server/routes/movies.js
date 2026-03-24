const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// GET /api/movies – list movies (optional: ?genre=Action&search=title)
router.get('/', async (req, res) => {
  try {
    const { genre, search, limit = 50 } = req.query;
    const filter = {};
    if (genre) filter.genre = genre;
    if (search) filter.title = { $regex: search, $options: 'i' };
    const movies = await Movie.find(filter).sort({ popularityScore: -1 }).limit(Number(limit)).lean();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/movies/by-tmdb/:tmdbId – find our movie by TMDB id (for linking from trending/discover)
router.get('/by-tmdb/:tmdbId', async (req, res) => {
  try {
    const tmdbId = Number(req.params.tmdbId);
    if (!tmdbId) return res.status(400).json({ message: 'Invalid TMDB id' });
    const movie = await Movie.findOne({ tmdbId }).lean();
    if (!movie) return res.status(404).json({ message: 'Movie not in catalog' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/movies/:id – single movie
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).lean();
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
