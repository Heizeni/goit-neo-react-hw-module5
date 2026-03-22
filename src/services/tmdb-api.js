import axios from 'axios';

const tmdbApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export const getTrendingMovies = async () => {
  const response = await tmdbApi.get('/trending/movie/day', {
    params: {
      language: 'en-US',
    },
  });

  return response.data.results;
};

export const searchMovies = async query => {
  const response = await tmdbApi.get('/search/movie', {
    params: {
      query,
      include_adult: false,
      language: 'en-US',
      page: 1,
    },
  });

  return response.data.results;
};

export const getMovieDetails = async movieId => {
  const response = await tmdbApi.get(`/movie/${movieId}`, {
    params: {
      language: 'en-US',
    },
  });

  return response.data;
};

export const getMovieCredits = async movieId => {
  const response = await tmdbApi.get(`/movie/${movieId}/credits`, {
    params: {
      language: 'en-US',
    },
  });

  return response.data.cast;
};

export const getMovieReviews = async movieId => {
  const response = await tmdbApi.get(`/movie/${movieId}/reviews`, {
    params: {
      language: 'en-US',
      page: 1,
    },
  });

  return response.data.results;
};

export const getImageUrl = path => {
  if (!path) {
    return 'https://via.placeholder.com/300x450?text=No+Image';
  }

  return `https://image.tmdb.org/t/p/w500${path}`;
};