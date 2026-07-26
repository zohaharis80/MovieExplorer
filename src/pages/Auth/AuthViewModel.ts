import { useState } from 'react';
import * as AuthModel from './AuthModel';
import type { User } from '../../types/auth';

export interface AuthViewModelState {
  user: User | null;
  email: string;
  password: string;
  mode: 'login' | 'register';
  loading: boolean;
  error: string | null;
}

export function useAuthViewModel() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);

    try {
      const authResult =
        mode === 'login'
          ? await AuthModel.login(email, password)
          : await AuthModel.register(email, password);

      setUser(authResult);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode((currentMode) => (currentMode === 'login' ? 'register' : 'login'));
    setError(null);
  };

  return {
    user,
    email,
    password,
    mode,
    loading,
    error,
    setEmail,
    setPassword,
    handleSubmit,
    toggleMode,
  };
}

export default useAuthViewModel;
