const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  mood: {
    type: String,
    required: true,
  },
  recommendedMovies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
  }],
}, { timestamps: true });

module.exports = mongoose.model('Recommendation', recommendationSchema);
