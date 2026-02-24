const Movie = require('../models/Movie');
const Recommendation = require('../models/Recommendation');
const User = require('../models/User');

// Map mood to preferred genres for filtering
const moodToGenres = {
  happy: ['Comedy', 'Animation', 'Family'],
  sad: ['Drama', 'Romance'],
  excited: ['Action', 'Adventure', 'Thriller', 'Sci-Fi'],
  relaxed: ['Comedy', 'Drama', 'Romance'],
  romantic: ['Romance', 'Drama', 'Comedy'],
  adventurous: ['Adventure', 'Action', 'Fantasy'],
  thoughtful: ['Drama', 'Mystery', 'Thriller'],
  scared: ['Horror', 'Thriller'],
};

async function getRecommendedMovies(userId, mood, limit = 10) {
  const user = await User.findById(userId).populate('ratings').lean();
  const genres = moodToGenres[mood.toLowerCase()] || ['Drama', 'Comedy'];
  const preferred = user?.preferredGenres?.length ? user.preferredGenres : genres;
  const combinedGenres = [...new Set([...genres, ...preferred])];

  const movies = await Movie.find({
    $or: [
      { genre: { $in: combinedGenres } },
      { genre: { $size: 0 } },
    ],
  })
    .sort({ popularityScore: -1 })
    .limit(limit * 2)
    .lean();

  // If no genre match, return by popularity
  const list = movies.length ? movies : await Movie.find().sort({ popularityScore: -1 }).limit(limit).lean();
  return list.slice(0, limit).map((m) => m._id);
}

async function createRecommendation(userId, mood) {
  const movieIds = await getRecommendedMovies(userId, mood);
  const rec = await Recommendation.create({
    user: userId,
    mood,
    recommendedMovies: movieIds,
  });
  await rec.populate('recommendedMovies');
  return rec;
}

module.exports = { getRecommendedMovies, createRecommendation, moodToGenres };
