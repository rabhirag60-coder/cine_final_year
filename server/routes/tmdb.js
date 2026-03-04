const express = require('express');

const router = express.Router();
const TMDB_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w200';

function getApiKey() {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error('TMDB_API_KEY is not set');
  return key;
}

async function tmdbFetch(path, params = {}) {
  const key = getApiKey();
  const url = new URL(`${TMDB_BASE}${path}`);
  url.searchParams.set('api_key', key);
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== '') url.searchParams.set(k, v);
  });
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
}

// GET /api/tmdb/trending?page=1
router.get('/trending', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await tmdbFetch('/trending/movie/week', { page });
    const results = (data.results || []).map((m) => ({
      id: m.id,
      title: m.title,
      overview: m.overview,
      poster_path: m.poster_path,
      posterURL: m.poster_path ? `${IMAGE_BASE}${m.poster_path}` : null,
      release_date: m.release_date,
      releaseYear: m.release_date ? parseInt(m.release_date.slice(0, 4), 10) : null,
      vote_average: m.vote_average,
      popularity: m.popularity,
    }));
    res.json({ results, total_pages: data.total_pages || 1, page: data.page });
  } catch (err) {
    res.status(500).json({ message: err.message || 'TMDB request failed' });
  }
});

// GET /api/tmdb/search?query=...&page=1
router.get('/search', async (req, res) => {
  try {
    const query = req.query.query?.trim();
    if (!query) return res.status(400).json({ message: 'Query is required' });
    const page = req.query.page || 1;
    const data = await tmdbFetch('/search/movie', { query, page });
    const results = (data.results || []).map((m) => ({
      id: m.id,
      title: m.title,
      overview: m.overview,
      poster_path: m.poster_path,
      posterURL: m.poster_path ? `${IMAGE_BASE}${m.poster_path}` : null,
      release_date: m.release_date,
      releaseYear: m.release_date ? parseInt(m.release_date.slice(0, 4), 10) : null,
      vote_average: m.vote_average,
      popularity: m.popularity,
    }));
    res.json({ results, total_pages: data.total_pages || 1, page: data.page });
  } catch (err) {
    res.status(500).json({ message: err.message || 'TMDB request failed' });
  }
});

// GET /api/tmdb/movie/:id – full details (for adding to DB)
router.get('/movie/:id', async (req, res) => {
  try {
    const data = await tmdbFetch(`/movie/${req.params.id}`);
    const genres = (data.genres || []).map((g) => g.name);
    res.json({
      id: data.id,
      title: data.title,
      overview: data.overview || '',
      poster_path: data.poster_path,
      posterURL: data.poster_path ? `${IMAGE_BASE}${data.poster_path}` : '',
      release_date: data.release_date,
      releaseYear: data.release_date ? parseInt(data.release_date.slice(0, 4), 10) : null,
      original_language: data.original_language || '',
      genres,
      popularity: data.popularity || 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'TMDB request failed' });
  }
});

module.exports = router;
