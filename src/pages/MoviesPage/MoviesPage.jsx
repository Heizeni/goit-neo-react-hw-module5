import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieList from '../../components/MovieList/MovieList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import { searchMovies } from '../../services/tmdb-api.js';
import css from './MoviesPage.module.css';

function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [inputValue, setInputValue] = useState(searchParams.get('query') ?? '');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const query = searchParams.get('query') ?? '';

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const data = await searchMovies(query);
        setMovies(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  const handleSubmit = event => {
    event.preventDefault();

    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      setSearchParams({});
      return;
    }

    setSearchParams({ query: trimmedValue });
  };

  const handleChange = event => {
    setInputValue(event.target.value);
  };

  return (
    <main className={css.page}>
      <form onSubmit={handleSubmit} className={css.form}>
        <input
          type="text"
          name="query"
          value={inputValue}
          onChange={handleChange}
          autoComplete="off"
          autoFocus
          placeholder="Search movies"
          className={css.input}
        />
        <button type="submit" className={css.button}>
          Search
        </button>
      </form>

      {isLoading && <Loader />}

      {isError && <p className={css.message}>Failed to fetch movies.</p>}

      {!isLoading && query && movies.length === 0 && !isError && (
        <p className={css.message}>No movies found for your request.</p>
      )}

      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

export default MoviesPage;