import type { Movie } from '../../types/movie';
import { addFavourite, removeFavourite, getFavourites } from '../../services/firebaseService';

export interface FavouritesData {
  // Placeholder for Favourites-specific data and business logic
}

export async function loadFavourites(userId: string): Promise<Movie[]> {
  return getFavourites(userId);
}

export async function saveFavourite(userId: string, movie: Movie): Promise<void> {
  await addFavourite(userId, movie);
}

export async function deleteFavourite(userId: string, imdbID: string): Promise<void> {
  await removeFavourite(userId, imdbID);
}
