import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getImageUrl, getMovieCredits } from '../../services/tmdb-api.js';
import Loader from '../Loader/Loader.jsx';
import css from './MovieCast.module.css';

function MovieCast() {
  const { movieId } = useParams();

  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchCast = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const data = await getMovieCredits(movieId);
        setCast(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCast();
  }, [movieId]);

  // ⏳ Loading
  if (isLoading) {
    return <Loader />;
  }

  // ❌ Error
  if (isError) {
    return <p className={css.message}>Failed to load cast information.</p>;
  }

  // 🚫 Немає даних
  if (cast.length === 0) {
    return (
      <p className={css.message}>
        We don&apos;t have any cast information for this movie.
      </p>
    );
  }

  // ✅ Рендер
  return (
    <ul className={css.list}>
      {cast.map(actor => (
        <li key={actor.cast_id || actor.credit_id} className={css.item}>
          <img
            src={getImageUrl(actor.profile_path)}
            alt={actor.name}
            className={css.image}
          />
          <h3 className={css.name}>{actor.name}</h3>
          <p className={css.text}>
            Character: {actor.character || 'Unknown'}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default MovieCast;