import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { searchMovies } from './services/omdbMovieService'

// Test call to verify that the search service and logs work
searchMovies('Batman')
  .then(movies => {
    console.log('[Test Search] Success! Retrieved movies:', movies);
  })
  .catch(err => {
    console.error('[Test Search] Failed with error:', err);
  });

import { AuthProvider } from './contex/AuthContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)

