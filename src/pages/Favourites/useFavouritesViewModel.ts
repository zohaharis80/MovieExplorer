import { useEffect, useState } from 'react';
import type { Movie } from '../../types/movie';
import { useAuthContext } from '../../contex/AuthContext';
import { deleteFavourite, loadFavourites } from './FavouritesModel';

export function useFavouritesViewModel() {
  const { user } = useAuthContext();
  const [favourites, setFavourites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMovies = async () => {
    if (!user?.uid) {
      setFavourites([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const movies = await loadFavourites(user.uid);
      setFavourites(movies);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load favourites.');
    } finally {
      setLoading(false);
    }
  };

  const removeMovie = async (imdbID: string) => {
    if (!user?.uid) {
      setError('User is not authenticated.');
      return;
    }

    setError(null);

    try {
      await deleteFavourite(user.uid, imdbID);
      setFavourites((currentFavourites) =>
        currentFavourites.filter((movie) => movie.imdbID !== imdbID),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove favourite.');
    }
  };

  useEffect(() => {
    void loadMovies();
  }, [user?.uid]);

  return {
    favourites,
    loading,
    error,
    loadMovies,
    removeMovie,
  };
}
