import MovieCard from '../../components/MovieCard/MovieCard';
import { useFavouritesViewModel } from './useFavouritesViewModel';

export default function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel();

  return (
    <div className="favourites-view">
      {loading && <p>Loading favourites...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && favourites.length === 0 && (
        <p>You have no favourite movies yet.</p>
      )}

      {!loading && !error && favourites.length > 0 && (
        <ul className="movie-grid">
          {favourites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              showFavouriteButton={false}
              onRemove={removeMovie}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
