import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthContext } from '../contex/AuthContext';
import { logout } from '../pages/Auth/AuthModel';

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('query') ?? '';
  const [query, setQuery] = useState(queryParam);
  const { user } = useAuthContext();

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedQuery = query.trim();
    const search = trimmedQuery ? `?query=${encodeURIComponent(trimmedQuery)}` : '';

    navigate({ pathname: '/', search });
  };

  return (
    <header className="app-header">
      <div className="header-main-row">
        <nav className="header-nav">
          <NavLink
            to="/"
            onClick={(event) => {
              event.preventDefault();
              navigate('/', { state: { reload: Date.now() } });
            }}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink 
            to="/favourites" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Favourites
          </NavLink>
        </nav>

        {user && (
          <button type="button" className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      {/* Search form */}
      <form className="header-search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">
          <svg 
            className="search-icon" 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search movies, shows..." 
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </header>
  );
}
