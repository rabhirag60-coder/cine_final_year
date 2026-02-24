const express = require('express');
const { protect } = require('../middleware/auth');
const Recommendation = require('../models/Recommendation');
const { createRecommendation } = require('../services/recommendationService');

const router = express.Router();
router.use(protect);

// POST /api/recommendations – get recommendations for a mood
router.post('/', async (req, res) => {
  try {
    const { mood } = req.body;
    if (!mood || typeof mood !== 'string') {
      return res.status(400).json({ message: 'Please provide a mood' });
    }
    const rec = await createRecommendation(req.user._id, mood.trim());
    res.status(201).json(rec);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/recommendations – current user's recommendation history
router.get('/', async (req, res) => {
  try {
    const list = await Recommendation.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('recommendedMovies')
      .lean();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
