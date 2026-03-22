import { useEffect, useState } from 'react';
import MovieList from '../../components/MovieList/MovieList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import { getTrendingMovies } from '../../services/tmdb-api.js';
import css from './HomePage.module.css';

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const data = await getTrendingMovies();
        setMovies(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  return (
    <main className={css.page}>
      <h1 className={css.title}>Trending today</h1>

      {isLoading && <Loader />}

      {isError && (
        <p className={css.message}>
          Something went wrong. Please reload the page and try again.
        </p>
      )}

      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

export default HomePage;