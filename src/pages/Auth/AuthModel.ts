import type { User } from '../../types/auth';
import { registerUser, loginUser, logoutUser } from '../../services/authService';

export interface AuthModelData {
  // placeholder for auth-related data and business logic
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function validateCredentials(email: string, password: string) {
  if (!email || email.trim() === '') {
    throw new Error('Email is required.');
  }

  if (!password || password.trim() === '') {
    throw new Error('Password is required.');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters long.');
  }
}

export async function register(email: string, password: string): Promise<User> {
  const normalized = normalizeEmail(email);
  validateCredentials(normalized, password);

  try {
    const user = await registerUser(normalized, password);
    return user;
  } catch (err) {
    // Propagate readable errors from authService
    throw err instanceof Error ? err : new Error('Registration failed.');
  }
}

export async function login(email: string, password: string): Promise<User> {
  const normalized = normalizeEmail(email);
  validateCredentials(normalized, password);

  try {
    const user = await loginUser(normalized, password);
    return user;
  } catch (err) {
    throw err instanceof Error ? err : new Error('Login failed.');
  }
}

export async function logout(): Promise<void> {
  try {
    await logoutUser();
  } catch (err) {
    throw err instanceof Error ? err : new Error('Logout failed.');
  }
}

export async function getCurrentUser(): Promise<User | null> {
  // Left as a placeholder — auth state is best read via subscribeToAuthChanges
  return null;
}

export default {} as AuthModelData;
