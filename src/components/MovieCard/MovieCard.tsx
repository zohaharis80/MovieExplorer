import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveFavourite } from '../../pages/Favourites/FavouritesModel';
import { useAuthContext } from '../../contex/AuthContext';
import type { Movie } from '../../types/movie';

interface MovieCardProps {
  movie: Movie;
  showFavouriteButton?: boolean;
  onRemove?: (imdbID: string) => void;
}

export default function MovieCard({
  movie,
  showFavouriteButton = true,
  onRemove,
}: MovieCardProps) {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [posterLoadError, setPosterLoadError] = useState(false);

  const handleFavouriteClick = async () => {
    if (!user?.uid) {
      navigate('/favourites');
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      await saveFavourite(user.uid, movie);
      setFeedback('Saved to favourites');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add favourite.';
      console.error('Favourite save failed:', error);
      setFeedback(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <li className="movie-card">
      {movie.Poster && movie.Poster !== 'N/A' && !posterLoadError ? (
        <img
          className="movie-poster"
          src={movie.Poster}
          alt={movie.Title}
          onError={() => setPosterLoadError(true)}
        />
      ) : (
        <div className="movie-poster movie-poster--placeholder">No poster available</div>
      )}

      <div className="movie-card__content">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-meta">{movie.Year}</p>
        <p className="movie-meta">{movie.Type}</p>
      </div>

      <div className="movie-card__footer">
        {showFavouriteButton && (
          <button
            type="button"
            className="movie-favourite-button"
            onClick={() => void handleFavouriteClick()}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Favourite'}
          </button>
        )}

        {onRemove && (
          <button
            type="button"
            className="movie-favourite-button movie-card__remove-button"
            onClick={() => onRemove(movie.imdbID)}
          >
            Remove
          </button>
        )}
      </div>

      {feedback && <p className="movie-meta movie-card__feedback">{feedback}</p>}
    </li>
  );
}
