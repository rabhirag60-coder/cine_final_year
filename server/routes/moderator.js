const express = require('express');
const { protect, role } = require('../middleware/auth');
const User = require('../models/User');
const Movie = require('../models/Movie');
const Recommendation = require('../models/Recommendation');

const router = express.Router();
router.use(protect);
router.use(role('moderator'));

// GET /api/moderator/analytics
router.get('/analytics', async (req, res) => {
  try {
    const totalRecommendations = await Recommendation.countDocuments();
    const recsByMood = await Recommendation.aggregate([
      { $group: { _id: '$mood', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const users = await User.find().select('ratings').lean();
    let totalRatings = 0;
    users.forEach((u) => {
      const r = u.ratings;
      if (r && typeof r === 'object') totalRatings += Object.keys(r).length;
    });
    res.json({
      totalRecommendations,
      totalRatings,
      byMood: recsByMood.reduce((acc, x) => ({ ...acc, [x._id]: x.count }), {}),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/moderator/recommendations – all recommendation logs
router.get('/recommendations', async (req, res) => {
  try {
    const list = await Recommendation.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .populate('user', 'name email')
      .populate('recommendedMovies', 'title posterURL releaseYear')
      .lean();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/moderator/ratings – all user ratings with movie titles
router.get('/ratings', async (req, res) => {
  try {
    const users = await User.find().select('name email ratings').lean();
    const movieIds = new Set();
    const rows = [];
    users.forEach((u) => {
      const r = u.ratings;
      if (!r || typeof r !== 'object') return;
      Object.entries(r).forEach(([movieId, score]) => {
        movieIds.add(movieId);
        rows.push({
          userId: u._id.toString(),
          userEmail: u.email,
          userName: u.name,
          movieId,
          score,
        });
      });
    });
    const movies = await Movie.find({ _id: { $in: Array.from(movieIds) } }).lean();
    const titleMap = movies.reduce((acc, m) => ({ ...acc, [m._id.toString()]: m.title }), {});
    const withTitles = rows.map((row) => ({ ...row, movieTitle: titleMap[row.movieId] || '—' }));
    res.json(withTitles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/moderator/ratings – remove one user's rating (inappropriate review)
router.delete('/ratings', async (req, res) => {
  try {
    const { userId, movieId } = req.body;
    if (!userId || !movieId) {
      return res.status(400).json({ message: 'Provide userId and movieId' });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.ratings.delete(movieId);
    user.markModified('ratings');
    await user.save();
    res.json({ message: 'Rating removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
