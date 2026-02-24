require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('../models/Movie');

const sampleMovies = [
  { title: 'The Shawshank Redemption', genre: ['Drama'], language: 'English', releaseYear: 1994, description: 'Two imprisoned men bond over a number of years.', popularityScore: 95, posterURL: 'https://image.tmdb.org/t/p/w200/9O7gLzmreU0nGkIB6K3BsJbzvNv.jpg' },
  { title: 'The Dark Knight', genre: ['Action', 'Crime', 'Drama'], language: 'English', releaseYear: 2008, description: 'Batman must accept one of the greatest tests to fight injustice.', popularityScore: 92, posterURL: 'https://image.tmdb.org/t/p/w200/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
  { title: 'Inception', genre: ['Action', 'Sci-Fi', 'Thriller'], language: 'English', releaseYear: 2010, description: 'A thief who steals secrets through dream-sharing technology.', popularityScore: 90, posterURL: 'https://image.tmdb.org/t/p/w200/9gk7adHYeDvHkCSEqAvQNLV5HuS.jpg' },
  { title: 'Forrest Gump', genre: ['Drama', 'Romance'], language: 'English', releaseYear: 1994, description: 'The presidencies of Kennedy and Johnson through the eyes of an Alabama man.', popularityScore: 88, posterURL: 'https://image.tmdb.org/t/p/w200/saHP97rTPS5eLmrLQEcANmKkFWO.jpg' },
  { title: 'The Matrix', genre: ['Action', 'Sci-Fi'], language: 'English', releaseYear: 1999, description: 'A computer hacker learns about the true nature of reality.', popularityScore: 87, posterURL: 'https://image.tmdb.org/t/p/w200/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
  { title: 'Titanic', genre: ['Drama', 'Romance'], language: 'English', releaseYear: 1997, description: 'A seventeen-year-old aristocrat falls in love with a kind artist.', popularityScore: 85, posterURL: 'https://image.tmdb.org/t/p/w200/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },
  { title: 'Superbad', genre: ['Comedy'], language: 'English', releaseYear: 2007, description: 'Two co-dependent high school seniors try to score alcohol for a party.', popularityScore: 82, posterURL: 'https://image.tmdb.org/t/p/w200/4K4Qv4i4VgP47pEvwT9UJcFUVvN.jpg' },
  { title: 'Get Out', genre: ['Horror', 'Thriller'], language: 'English', releaseYear: 2017, description: 'A young African-American visits his white girlfriend\'s parents.', popularityScore: 84, posterURL: 'https://image.tmdb.org/t/p/w200/1SwAVYpuLj8KsHxllTF8Dt9dSSZ.jpg' },
  { title: 'Spirited Away', genre: ['Animation', 'Family', 'Fantasy'], language: 'Japanese', releaseYear: 2001, description: 'A girl wanders into a world ruled by gods and spirits.', popularityScore: 86, posterURL: 'https://image.tmdb.org/t/p/w200/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg' },
  { title: 'Interstellar', genre: ['Adventure', 'Drama', 'Sci-Fi'], language: 'English', releaseYear: 2014, description: 'A team of explorers travel through a wormhole in space.', popularityScore: 89, posterURL: 'https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
  { title: 'La La Land', genre: ['Comedy', 'Drama', 'Romance'], language: 'English', releaseYear: 2016, description: 'A jazz pianist falls for an aspiring actress in Los Angeles.', popularityScore: 81, posterURL: 'https://image.tmdb.org/t/p/w200/4FvJwSDujx9AO4QVNnj7T3dPnLq.jpg' },
  { title: 'Jurassic Park', genre: ['Adventure', 'Sci-Fi'], language: 'English', releaseYear: 1993, description: 'A pragmatic paleontologist visits a dinosaur theme park.', popularityScore: 83, posterURL: 'https://image.tmdb.org/t/p/w200/oE7xtGDqZn7Yr5YdOxVjfKyL2TQ.jpg' },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await Movie.deleteMany({});
  await Movie.insertMany(sampleMovies);
  console.log('Seeded', sampleMovies.length, 'movies');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
