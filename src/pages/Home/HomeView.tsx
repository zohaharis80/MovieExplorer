import MovieCard from '../../components/MovieCard/MovieCard';
import { useHomeViewModel } from './useHomeViewModel';

export default function HomeView() {
  const { movies, isLoading, error } = useHomeViewModel();

  return (
    <div className="home-view">
      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      <ul className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </ul>
    </div>
  );
}
