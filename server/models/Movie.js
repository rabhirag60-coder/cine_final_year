const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  genre: {
    type: [String],
    default: [],
  },
  language: {
    type: String,
    default: '',
  },
  releaseYear: {
    type: Number,
    default: null,
  },
  posterURL: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  popularityScore: {
    type: Number,
    default: 0,
  },
  tmdbId: {
    type: Number,
    default: null,
  },
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
