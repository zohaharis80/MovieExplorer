import { searchMovies, type Moviel } from '../../services/omdbMovieService';
import type { Movie } from '../../types/movie';

export interface HomeData {
  // Placeholder for Home-specific data and business logic
}

const SEED_KEYWORDS = [
  'Avengers',
  'Harry Potter',
  'Star Wars',
  'Spider-Man',
  'Marvel',
  'Disney',
  'Matrix',
  'Lord of the Rings',
  'Fast',
  'Mission Impossible',
  'Pixar',
  'Horror',
  'Comedy',
  'Action',
];
const MAX_RESULTS = 20;

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const temp = shuffled[index];
    shuffled[index] = shuffled[swapIndex];
    shuffled[swapIndex] = temp;
  }

  return shuffled;
}

function getUniqueMovies(movies: Movie[]): Movie[] {
  const seenIds = new Set<string>();

  return movies.filter((movie) => {
    if (!movie.imdbID || seenIds.has(movie.imdbID)) {
      return false;
    }

    seenIds.add(movie.imdbID);
    return true;
  });
}

export async function getMovies(query: string): Promise<Moviel> {
  const cleanedQuery = query.trim();

  if (cleanedQuery.length < 2) {
    return [];
  }

  return searchMovies(cleanedQuery);
}

export async function initialMovies(): Promise<Moviel> {
  const shuffledKeywords = shuffleItems(SEED_KEYWORDS);
  const selectedKeywords: string[] = [];

  for (const keyword of shuffledKeywords) {
    if (selectedKeywords.length >= SEED_KEYWORDS.length) {
      break;
    }

    if (!selectedKeywords.includes(keyword)) {
      selectedKeywords.push(keyword);
    }
  }

  const searchResults = await Promise.all(
    selectedKeywords.map((keyword) => searchMovies(keyword).catch(() => [] as Movie[])),
  );

  const mergedMovies = searchResults.flat();
  const uniqueMovies = getUniqueMovies(mergedMovies);
  const shuffledMovies = shuffleItems(uniqueMovies);

  return shuffledMovies.slice(0, MAX_RESULTS);
}
