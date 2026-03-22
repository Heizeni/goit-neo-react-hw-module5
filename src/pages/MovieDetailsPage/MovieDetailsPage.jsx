import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import Loader from '../../components/Loader/Loader.jsx';
import { getImageUrl, getMovieDetails } from '../../services/tmdb-api.js';
import css from './MovieDetailsPage.module.css';

const buildLinkClass = ({ isActive }) => {
  return isActive ? `${css.additionalLink} ${css.active}` : css.additionalLink;
};

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const backLinkRef = useRef(location.state ?? '/movies');

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  return (
    <main className={css.page}>
      <Link to={backLinkRef.current} className={css.backLink}>
        Go back
      </Link>

      {isLoading && <Loader />}

      {isError && <p className={css.message}>Failed to load movie details.</p>}

      {movie && (
        <>
          <div className={css.card}>
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className={css.image}
            />

            <div className={css.info}>
              <h1 className={css.title}>
                {movie.title}{' '}
                {movie.release_date ? `(${movie.release_date.slice(0, 4)})` : ''}
              </h1>

              <p className={css.text}>
                User score: {movie.vote_average ? Math.round(movie.vote_average * 10) : 0}%
              </p>

              <h2 className={css.subtitle}>Overview</h2>
              <p className={css.text}>{movie.overview || 'No overview available.'}</p>

              <h2 className={css.subtitle}>Genres</h2>
              <p className={css.text}>
                {movie.genres.length > 0
                  ? movie.genres.map(genre => genre.name).join(', ')
                  : 'No genres available.'}
              </p>
            </div>
          </div>

          <div className={css.additionalInfo}>
            <h2 className={css.additionalTitle}>Additional information</h2>

            <ul className={css.additionalList}>
              <li>
                <NavLink to="cast" className={buildLinkClass}>
                  Cast
                </NavLink>
              </li>
              <li>
                <NavLink to="reviews" className={buildLinkClass}>
                  Reviews
                </NavLink>
              </li>
            </ul>
          </div>

          <Outlet />
        </>
      )}
    </main>
  );
}

export default MovieDetailsPage;