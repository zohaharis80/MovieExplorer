import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import HomeView from './pages/Home/HomeView';
import FavouritesView from './pages/Favourites/FavouritesView';
import AuthView from './pages/Auth/AuthView';
import { useAuthContext } from './contex/AuthContext';

function App() {
  const { user, authLoading } = useAuthContext();

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <main style={{ padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route
              path="/auth"
              element={
                authLoading ? (
                  <p>Checking authentication...</p>
                ) : user ? (
                  <Navigate to="/" replace />
                ) : (
                  <AuthView />
                )
              }
            />
            <Route
              path="/favourites"
              element={
                authLoading ? (
                  <p>Checking authentication...</p>
                ) : user ? (
                  <FavouritesView />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
