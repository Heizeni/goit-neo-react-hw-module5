import { Link, useLocation } from 'react-router-dom';
import { getImageUrl } from '../../services/tmdb-api.js';
import css from './MovieList.module.css';

function MovieList({ movies }) {
  const location = useLocation();

  return (
    <ul className={css.list}>
      {movies.map(movie => (
        <li key={movie.id} className={css.item}>
          <Link
            to={`/movies/${movie.id}`}
            state={location}
            className={css.link}
          >
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className={css.image}
            />
            <div className={css.content}>
              <h2 className={css.title}>{movie.title}</h2>
              <p className={css.text}>
                Release date: {movie.release_date || 'No information'}
              </p>
              <p className={css.text}>
                Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;