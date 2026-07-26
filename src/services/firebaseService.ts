import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { get, getDatabase, ref, remove, set } from 'firebase/database';
import type { Movie } from '../types/movie';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyDcVfaFEHKAAyaGrwdG7JQ5UynVPfV09nA',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'internship-reactproject-72e63.firebaseapp.com',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL ?? 'https://internship-reactproject-72e63-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'internship-reactproject-72e63',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'internship-reactproject-72e63.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '732329250656',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:732329250656:web:2eed1c0af3d852bebd1805',
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);

const FIREBASE_REQUEST_TIMEOUT_MS = 10000;

function toErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return typeof error === 'string' ? error : 'Unknown error';
}

function withTimeout<T>(promise: Promise<T>, message: string, timeoutMs = FIREBASE_REQUEST_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = globalThis.setTimeout(() => {
      reject(new Error(message));
    }, timeoutMs);

    promise.then(
      (value) => {
        globalThis.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        globalThis.clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function ensureUserId(userId: string) {
  if (!userId) {
    throw new Error('User ID is required to manage favourites.');
  }

  return userId;
}

function favouriteRef(userId: string, imdbID: string) {
  if (!imdbID) {
    throw new Error('Cannot add favourite without an imdbID.');
  }

  return ref(database, `users/${ensureUserId(userId)}/favourites/${imdbID}`);
}

function favouritesRootRef(userId: string) {
  return ref(database, `users/${ensureUserId(userId)}/favourites`);
}

export async function addFavourite(userId: string, movie: Movie): Promise<void> {
  ensureUserId(userId);
  if (!movie?.imdbID) {
    throw new Error('Cannot add favourite without an imdbID.');
  }

  const favRef = favouriteRef(userId, movie.imdbID);

  try {
    const snapshot = await withTimeout(
      get(favRef),
      `Timed out while checking favourite "${movie.imdbID}".`,
    );

    if (snapshot.exists()) {
      throw new Error('This movie is already in favourites.');
    }

    await withTimeout(
      set(favRef, movie),
      `Timed out while saving favourite "${movie.imdbID}".`,
    );
  } catch (error) {
    const msg = toErrorMessage(error);
    if (msg === 'This movie is already in favourites.') {
      throw new Error(msg);
    }

    throw new Error(`Failed to add favourite "${movie.imdbID}": ${msg}`);
  }
}

export async function removeFavourite(userId: string, imdbID: string): Promise<void> {
  ensureUserId(userId);

  if (!imdbID) {
    throw new Error('Cannot remove favourite without an imdbID.');
  }

  try {
    await withTimeout(
      remove(favouriteRef(userId, imdbID)),
      `Timed out while removing favourite "${imdbID}".`,
    );
  } catch (error) {
    throw new Error(`Failed to remove favourite "${imdbID}": ${toErrorMessage(error)}`);
  }
}

export async function getFavourites(userId: string): Promise<Movie[]> {
  ensureUserId(userId);

  try {
    const snapshot = await withTimeout(
      get(favouritesRootRef(userId)),
      `Timed out while loading favourites for user "${userId}".`,
    );

    if (!snapshot.exists()) {
      return [];
    }

    const rawValue = snapshot.val();
    if (!rawValue || typeof rawValue !== 'object') {
      return [];
    }

    return Object.values(rawValue as Record<string, Movie>).filter(
      (movie): movie is Movie => Boolean(movie && typeof movie === 'object' && 'imdbID' in movie),
    );
  } catch (error) {
    throw new Error(`Failed to load favourites: ${toErrorMessage(error)}`);
  }
}
