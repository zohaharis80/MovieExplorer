import { auth } from './firebaseService';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';
import type { User } from '../types/auth';

function readableAuthError(error: unknown): string {
  if (!error || typeof error !== 'object') return 'Authentication failed.';

  const code = (error as any).code as string | undefined;
  const message = (error as any).message as string | undefined;

  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered.';
    case 'auth/invalid-email':
      return 'The email address is invalid.';
    case 'auth/weak-password':
      return 'The password is too weak.';
    case 'auth/user-not-found':
      return 'No user found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Try again later.';
    case 'auth/popup-closed-by-user':
      return 'Authentication popup was closed.';
    default:
      return message ?? 'Authentication failed.';
  }
}

export async function registerUser(email: string, password: string): Promise<FirebaseUser> {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (!cred.user) throw new Error('Registration failed: no user returned.');
    return cred.user;
  } catch (err) {
    throw new Error(readableAuthError(err));
  }
}

export async function loginUser(email: string, password: string): Promise<FirebaseUser> {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    if (!cred.user) throw new Error('Login failed: no user returned.');
    return cred.user;
  } catch (err) {
    throw new Error(readableAuthError(err));
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (err) {
    throw new Error(readableAuthError(err));
  }
}

export function subscribeToAuthChanges(callback: (user: FirebaseUser | null) => void) {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    callback(user);
  });

  return unsubscribe;
}

export type { User };
