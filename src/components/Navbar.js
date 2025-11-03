import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await onLogout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  // Inline Styles
  const styles = {
    navbar: {
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
      borderBottom: '2px solid #e50914',
      padding: '0.8rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 4px 20px rgba(229, 9, 20, 0.2)'
    },
    container: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 1.5rem',
      gap: '1.5rem'
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
      flex: 1
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
      color: '#e50914',
      fontSize: '1.6rem',
      fontWeight: 'bold',
      transition: 'all 0.3s ease',
      minWidth: 'fit-content',
      padding: '0.3rem 0'
    },
    brandHover: {
      transform: 'scale(1.05)',
      textShadow: '0 0 20px rgba(229, 9, 20, 0.5)'
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    navLink: {
      textDecoration: 'none',
      color: 'white',
      padding: '0.4rem 0.8rem',
      borderRadius: '20px',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      fontWeight: '500',
      fontSize: '0.85rem',
      whiteSpace: 'nowrap'
    },
    activeNavLink: {
      background: '#e50914',
      color: 'white',
      boxShadow: '0 4px 15px rgba(229, 9, 20, 0.4)',
      transform: 'translateY(-1px)'
    },
    navLinkHover: {
      background: 'rgba(229, 9, 20, 0.1)',
      color: '#e50914',
      transform: 'translateY(-1px)'
    },
    centerSection: {
      display: 'flex',
      alignItems: 'center',
      flex: 2,
      maxWidth: '400px',
      justifyContent: 'center'
    },
    searchForm: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      width: '100%',
      maxWidth: '350px'
    },
    searchInput: {
      flex: 1,
      padding: '0.6rem 1.2rem',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'white',
      fontSize: '0.9rem',
      outline: 'none',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)'
    },
    searchInputFocus: {
      borderColor: '#e50914',
      background: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 0 20px rgba(229, 9, 20, 0.3)'
    },
    searchButton: {
      padding: '0.6rem 1.2rem',
      border: '2px solid #e50914',
      borderRadius: '20px',
      background: '#e50914',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      fontWeight: '500',
      fontSize: '0.85rem',
      whiteSpace: 'nowrap'
    },
    searchButtonHover: {
      background: 'transparent',
      color: '#e50914',
      transform: 'scale(1.05)'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      flex: 1,
      justifyContent: 'flex-end'
    },
    userInfo: {
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      fontWeight: '500',
      fontSize: '0.85rem',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '120px'
    },
    logoutButton: {
      padding: '0.5rem 1rem',
      border: '2px solid #e50914',
      borderRadius: '18px',
      background: 'transparent',
      color: '#e50914',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      fontWeight: '500',
      fontSize: '0.8rem',
      whiteSpace: 'nowrap'
    },
    logoutButtonHover: {
      background: '#e50914',
      color: 'white',
      transform: 'scale(1.05)'
    },
    authLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem'
    },
    authLink: {
      textDecoration: 'none',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '18px',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      fontWeight: '500',
      fontSize: '0.8rem',
      whiteSpace: 'nowrap'
    },
    authLinkHover: {
      background: '#e50914',
      color: 'white',
      transform: 'translateY(-1px)'
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: 'white',
      fontSize: '1.3rem',
      cursor: 'pointer',
      padding: '0.4rem'
    },
    mobileNav: {
      display: 'none',
      flexDirection: 'column',
      gap: '0.8rem',
      padding: '1.2rem',
      background: 'rgba(20, 20, 20, 0.95)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid #333'
    }
  };

  const [isBrandHovered, setIsBrandHovered] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [hoverStates, setHoverStates] = useState({});

  const handleMouseEnter = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: true }));
  };

  const handleMouseLeave = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: false }));
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        {/* Left Section - Brand + Navigation */}
        <div style={styles.leftSection}>
          {/* Brand */}
          <Link 
            to="/"
            style={{
              ...styles.brand,
              ...(isBrandHovered ? styles.brandHover : {})
            }}
            onMouseEnter={() => setIsBrandHovered(true)}
            onMouseLeave={() => setIsBrandHovered(false)}
          >
            🎬 MovieHub
          </Link>

          {/* Navigation Links */}
          <ul style={styles.navLinks}>
            <li>
              <Link 
                to="/"
                style={{
                  ...styles.navLink,
                  ...(isActiveLink('/') ? styles.activeNavLink : {}),
                  ...(hoverStates.home ? styles.navLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('home')}
                onMouseLeave={() => handleMouseLeave('home')}
              >
                🏠 Home
              </Link>
            </li>
            <li>
              <Link 
                to="/movies"
                style={{
                  ...styles.navLink,
                  ...(isActiveLink('/movies') ? styles.activeNavLink : {}),
                  ...(hoverStates.movies ? styles.navLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('movies')}
                onMouseLeave={() => handleMouseLeave('movies')}
              >
                🎞️ Movies
              </Link>
            </li>
            <li>
              <Link 
                to="/series"
                style={{
                  ...styles.navLink,
                  ...(isActiveLink('/series') ? styles.activeNavLink : {}),
                  ...(hoverStates.series ? styles.navLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('series')}
                onMouseLeave={() => handleMouseLeave('series')}
              >
                📺 Series
              </Link>
            </li>
            <li>
              <Link 
                to="/tv-shows"
                style={{
                  ...styles.navLink,
                  ...(isActiveLink('/tv-shows') ? styles.activeNavLink : {}),
                  ...(hoverStates.tvShows ? styles.navLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('tvShows')}
                onMouseLeave={() => handleMouseLeave('tvShows')}
              >
                📡 TV Shows
              </Link>
            </li>
            <li>
              <Link 
                to="/my-stuff"
                style={{
                  ...styles.navLink,
                  ...(isActiveLink('/my-stuff') ? styles.activeNavLink : {}),
                  ...(hoverStates.myStuff ? styles.navLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('myStuff')}
                onMouseLeave={() => handleMouseLeave('myStuff')}
              >
                💼 My Stuff
              </Link>
            </li>
          </ul>
        </div>

        {/* Center Section - Search */}
        <div style={styles.centerSection}>
          <form 
            style={styles.searchForm} 
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Search movies and series..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              style={{
                ...styles.searchInput,
                ...(isSearchFocused ? styles.searchInputFocus : {})
              }}
            />
            <button 
              type="submit"
              style={{
                ...styles.searchButton,
                ...(hoverStates.search ? styles.searchButtonHover : {})
              }}
              onMouseEnter={() => handleMouseEnter('search')}
              onMouseLeave={() => handleMouseLeave('search')}
            >
              🔍 Search
            </button>
          </form>
        </div>

        {/* Right Section - User Auth */}
        <div style={styles.rightSection}>
          {user ? (
            <>
              <span style={styles.userInfo}>
                👤 {user.displayName || user.email}
              </span>
              <button 
                onClick={handleLogout}
                style={{
                  ...styles.logoutButton,
                  ...(hoverStates.logout ? styles.logoutButtonHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('logout')}
                onMouseLeave={() => handleMouseLeave('logout')}
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <div style={styles.authLinks}>
              <Link 
                to="/login"
                style={{
                  ...styles.authLink,
                  ...(hoverStates.login ? styles.authLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('login')}
                onMouseLeave={() => handleMouseLeave('login')}
              >
                🔑 Login
              </Link>
              <Link 
                to="/register"
                style={{
                  ...styles.authLink,
                  ...(hoverStates.register ? styles.authLinkHover : {})
                }}
                onMouseEnter={() => handleMouseEnter('register')}
                onMouseLeave={() => handleMouseLeave('register')}
              >
                👥 Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          style={styles.mobileMenuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div style={styles.mobileNav}>
          <Link 
            to="/"
            style={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            🏠 Home
          </Link>
          <Link 
            to="/movies"
            style={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            🎞️ Movies
          </Link>
          <Link 
            to="/series"
            style={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            📺 Series
          </Link>
          <Link 
            to="/tv-shows"
            style={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            📡 TV Shows
          </Link>
          <Link 
            to="/my-stuff"
            style={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            💼 My Stuff
          </Link>
          <form 
            style={styles.searchForm} 
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Search movies and series..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            <button 
              type="submit"
              style={styles.searchButton}
            >
              🔍 Search
            </button>
          </form>
          {user ? (
            <button 
              onClick={handleLogout}
              style={styles.logoutButton}
            >
              🚪 Logout
            </button>
          ) : (
            <>
              <Link 
                to="/login"
                style={styles.authLink}
                onClick={() => setIsMenuOpen(false)}
              >
                🔑 Login
              </Link>
              <Link 
                to="/register"
                style={styles.authLink}
                onClick={() => setIsMenuOpen(false)}
              >
                👥 Register
              </Link>
            </>
          )}
        </div>
      )}

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 1024px) {
            .nav-links {
              gap: 0.8rem;
            }
            .search-form {
              max-width: 280px;
            }
          }

          @media (max-width: 768px) {
            .container {
              flex-wrap: wrap;
              gap: 1rem;
              padding: 0 1rem;
            }
            
            .left-section {
              order: 1;
              flex: 1;
              justify-content: space-between;
            }
            
            .center-section {
              order: 3;
              flex: 100%;
              max-width: 100%;
              margin-top: 0.8rem;
            }
            
            .right-section {
              order: 2;
              flex: 0;
            }
            
            .mobile-menu-button {
              display: block !important;
            }
            
            .nav-links {
              display: none;
            }
            
            .auth-links {
              display: none;
            }
            
            .user-info {
              display: none;
            }
            
            .mobile-nav {
              display: flex !important;
            }
          }

          @media (max-width: 480px) {
            .brand {
              font-size: 1.3rem;
            }
            
            .search-input {
              padding: 0.5rem 1rem;
              font-size: 0.85rem;
            }
            
            .search-button {
              padding: 0.5rem 1rem;
              font-size: 0.85rem;
            }
            
            .nav-link {
              padding: 0.6rem 0.8rem;
              font-size: 0.9rem;
            }
            
            .auth-link {
              padding: 0.5rem 0.8rem;
              font-size: 0.8rem;
            }
            
            .logout-button {
              padding: 0.5rem 0.8rem;
              font-size: 0.8rem;
            }
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;