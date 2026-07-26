import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getMovies, initialMovies } from './HomeModel';
import type { Movie } from '../../types/movie';

export function useHomeViewModel() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();
  const reloadToken = (location.state as { reload?: number } | null)?.reload ?? null;

  const loadInitialMovies = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const results = await initialMovies();
      setMovies(results);
    } catch (err) {
      setMovies([]);
      setError(err instanceof Error ? err.message : 'Something went wrong while loading the initial movie list.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadSearchMovies = useCallback(async (query: string) => {
    setError(null);
    setIsLoading(true);

    try {
      const results = await getMovies(query);
      setMovies(results);
    } catch (err) {
      setMovies([]);
      setError(err instanceof Error ? err.message : 'Something went wrong while searching for movies.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const urlSearchParams = new URLSearchParams(location.search);
    const query = urlSearchParams.get('query');

    if (query && query.trim().length > 0) {
      void loadSearchMovies(query);
    } else {
      void loadInitialMovies();
    }
  }, [location.pathname, location.search, reloadToken, loadInitialMovies, loadSearchMovies]);

  return {
    movies,
    isLoading,
    error,
  };
}
