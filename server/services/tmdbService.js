const TMDB_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w200';

async function fetchMovieById(tmdbId) {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error('TMDB_API_KEY is not set');
  const url = `${TMDB_BASE}/movie/${tmdbId}?api_key=${key}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Movie not found on TMDB');
  const data = await res.json();
  const genres = (data.genres || []).map((g) => g.name);
  return {
    title: data.title,
    genre: genres,
    language: data.original_language || '',
    releaseYear: data.release_date ? parseInt(data.release_date.slice(0, 4), 10) : null,
    posterURL: data.poster_path ? `${IMAGE_BASE}${data.poster_path}` : '',
    description: data.overview || '',
    popularityScore: Math.round((data.popularity || 0) * 10),
    tmdbId: data.id,
  };
}

module.exports = { fetchMovieById };
