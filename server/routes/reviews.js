const express = require('express');
const jwt = require('jsonwebtoken');
const { protect } = require('../middleware/auth');
const Review = require('../models/Review');

const router = express.Router();

// GET /api/reviews/activity – recent reviews (when logged in: exclude current user for "Friends Activity")
router.get('/activity', async (req, res) => {
  try {
    let excludeUserId = null;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        excludeUserId = decoded.id;
      } catch {
        // invalid or expired token – don't exclude
      }
    }
    const filter = excludeUserId ? { user: { $ne: excludeUserId } } : {};
    const list = await Review.find(filter)
      .sort({ createdAt: -1 })
      .limit(30)
      .populate('user', 'name')
      .populate('movie', 'title posterURL')
      .lean();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/reviews/movie/:movieId – read reviews for a movie (public)
router.get('/movie/:movieId', async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .sort({ createdAt: -1 })
      .populate('user', 'name role')
      .lean();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/reviews – create/update a review (protected)
router.post('/', protect, async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    if (!movieId) return res.status(400).json({ message: 'movieId is required' });
    const r = Number(rating);
    if (!r || r < 1 || r > 5) return res.status(400).json({ message: 'rating must be 1-5' });
    if (!comment || !String(comment).trim()) return res.status(400).json({ message: 'comment is required' });

    const updated = await Review.findOneAndUpdate(
      { user: req.user._id, movie: movieId },
      { rating: r, comment: String(comment).trim() },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).populate('user', 'name role');

    res.status(201).json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'You already reviewed this movie' });
    }
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

