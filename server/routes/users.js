const express = require('express');
const { protect } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();
router.use(protect);

// GET /api/users/me
router.get('/me', (req, res) => {
  res.json(req.user);
});

// PUT /api/users/me – update profile (e.g. preferredGenres)
router.put('/me', async (req, res) => {
  try {
    const { preferredGenres } = req.body;
    const user = await User.findById(req.user._id);
    if (preferredGenres && Array.isArray(preferredGenres)) user.preferredGenres = preferredGenres;
    await user.save();
    const updated = await User.findById(user._id).select('-password').lean();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/users/me/watchlist
router.get('/me/watchlist', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('watchlist').lean();
    res.json(user.watchlist || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/users/me/watchlist/:movieId
router.post('/me/watchlist/:movieId', async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const id = req.params.movieId;
    if (!user.watchlist.some((m) => m.toString() === id)) {
      user.watchlist.push(id);
      await user.save();
    }
    const updated = await User.findById(user._id).populate('watchlist').lean();
    res.json(updated.watchlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/users/me/watchlist/:movieId
router.delete('/me/watchlist/:movieId', async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.watchlist = user.watchlist.filter((m) => m.toString() !== req.params.movieId);
    await user.save();
    const updated = await User.findById(user._id).populate('watchlist').lean();
    res.json(updated.watchlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/users/me/ratings – body: { movieId, score } (1-5)
router.post('/me/ratings', async (req, res) => {
  try {
    const { movieId, score } = req.body;
    if (!movieId || score == null || score < 1 || score > 5) {
      return res.status(400).json({ message: 'Provide movieId and score (1-5)' });
    }
    const user = await User.findById(req.user._id);
    user.ratings.set(String(movieId), Number(score));
    await user.save();
    const ratingsObj = user.ratings instanceof Map ? Object.fromEntries(user.ratings) : user.ratings;
    res.json({ ratings: ratingsObj });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
