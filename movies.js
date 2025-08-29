// Local images configuration
const PLACEHOLDER_POSTER = 'images/placeholder.png';

// Static movies dataset
// Each movie includes: id, title, poster (local image path), year, rating, description
// Optional fields like type and genres are included to preserve existing filters
const movies = [
  {
    id: 'tt0468569',
    title: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    poster: 'images/dark-knight.png',
    description: 'Batman faces his greatest psychological and physical tests when the Joker wreaks havoc in Gotham.',
    type: 'movie',
    genres: ['Action', 'Crime', 'Drama']
  },
  {
    id: 'tt4154796',
    title: 'Avengers: Endgame',
    year: 2019,
    rating: 8.4,
    poster: 'images/avengers-endgame.png',
    description: 'The Avengers assemble once more to reverse the damage caused by Thanos and restore balance to the universe.',
    type: 'movie',
    genres: ['Action', 'Sci-Fi']
  },
  {
    id: 'tt0903747',
    title: 'Breaking Bad',
    year: 2008,
    rating: 9.5,
    poster: 'images/breaking-bad.png',
    description: 'A chemistry teacher turned methamphetamine producer partners with a former student in a dangerous criminal underworld.',
    type: 'tv',
    genres: ['Crime', 'Drama', 'Thriller']
  },
  {
    id: 'tt7366338',
    title: 'Chernobyl',
    year: 2019,
    rating: 9.3,
    poster: 'images/chernobyl.png',
    description: 'A dramatization of the true story of one of the worst man-made catastrophes in history.',
    type: 'tv',
    genres: ['Drama', 'History']
  },
  {
    id: 'tt15398776',
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.3,
    poster: 'images/oppenheimer.png',
    description: 'The story of J. Robert Oppenheimer, the father of the atomic bomb, and the moral dilemmas he faced.',
    type: 'movie',
    genres: ['Drama', 'History']
  },
  {
    id: 'tt0944947',
    title: 'Game of Thrones',
    year: 2011,
    rating: 8.5,
    poster: 'images/game-of-thrones.png',
    description: 'Noble families vie for control of the Iron Throne as an ancient enemy returns after being dormant for millennia.',
    type: 'tv',
    genres: ['Action', 'Adventure', 'Drama']
  },
  {
    id: 'tt7286456',
    title: 'Joker',
    year: 2019,
    rating: 8.4,
    poster: 'images/joker.png',
    description: 'A failed comedian descends into madness and becomes the iconic criminal mastermind known as the Joker.',
    type: 'movie',
    genres: ['Crime', 'Drama', 'Thriller']
  },
  {
    id: 'tt1392190',
    title: 'Mad Max: Fury Road',
    year: 2015,
    rating: 8.1,
    poster: 'images/mad-max-fury-road.png',
    description: 'In a post-apocalyptic wasteland, Max teams up with Furiosa to flee a tyrant and his army.',
    type: 'movie',
    genres: ['Action', 'Adventure', 'Sci-Fi']
  },
  {
    id: 'tt3581920',
    title: 'The Last of Us',
    year: 2023,
    rating: 8.7,
    poster: 'images/the-last-of-us.png',
    description: 'A hardened survivor and a teenage girl journey across a ravaged United States.',
    type: 'tv',
    genres: ['Drama', 'Horror', 'Adventure']
  },
  {
    id: 'tt0816692',
    title: 'Interstellar',
    year: 2014,
    rating: 8.7,
    poster: 'images/interstellar.png',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    type: 'movie',
    genres: ['Adventure', 'Drama', 'Sci-Fi']
  },
  {
    id: 'tt0000000-noposter',
    title: 'Unknown Poster Example',
    year: 2020,
    rating: 7.2,
    poster: '',
    description: 'This entry demonstrates automatic fallback to the placeholder image when poster is missing.',
    type: 'movie',
    genres: ['Drama']
  }
];


