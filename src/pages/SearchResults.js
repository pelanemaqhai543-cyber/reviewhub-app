import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import MovieCard from '../components/MovieCard';

const SearchResults = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
      searchMovies(query);
    }
  }, [location]);

  const searchMovies = async (query) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/movies/search?query=${query}`);
      setMovies(response.data.results);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.history.pushState({}, '', `/search?q=${encodeURIComponent(searchQuery)}`);
      searchMovies(searchQuery);
    }
  };

  // Responsive styles
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
      color: 'white',
      padding: '2rem 1rem'
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '2rem',
      textAlign: 'center'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #e50914, #ff6b6b)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '1.5rem'
    },
    searchForm: {
      maxWidth: '600px',
      margin: '0 auto 2rem'
    },
    searchContainer: {
      display: 'flex',
      gap: '0.5rem',
      width: '100%'
    },
    searchInput: {
      flex: 1,
      padding: 'clamp(0.8rem, 2vw, 1rem) clamp(1rem, 2.5vw, 1.5rem)',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'white',
      fontSize: 'clamp(0.9rem, 2vw, 1rem)',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    searchInputFocus: {
      borderColor: '#e50914',
      background: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 0 20px rgba(229, 9, 20, 0.3)'
    },
    searchButton: {
      padding: 'clamp(0.8rem, 2vw, 1rem) clamp(1.5rem, 3vw, 2rem)',
      backgroundColor: '#e50914',
      border: 'none',
      borderRadius: '25px',
      color: 'white',
      fontSize: 'clamp(0.9rem, 2vw, 1rem)',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap'
    },
    searchButtonHover: {
      backgroundColor: '#b2070f',
      transform: 'translateY(-2px)'
    },
    loadingContainer: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '3rem',
      gap: '1rem'
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '4px solid #333',
      borderTop: '4px solid #e50914',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    noResults: {
      textAlign: 'center',
      padding: '4rem 2rem',
      color: 'rgba(255, 255, 255, 0.6)'
    },
    noResultsTitle: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      marginBottom: '1rem',
      color: '#fff'
    },
    noResultsText: {
      fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
      opacity: 0.8
    },
    moviesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      padding: '1rem 0'
    },
    resultsInfo: {
      textAlign: 'center',
      marginBottom: '2rem',
      padding: '1rem'
    },
    resultsCount: {
      fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
      color: '#e50914',
      fontWeight: 'bold'
    },
    searchQuery: {
      fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
      color: '#fff',
      marginBottom: '0.5rem'
    }
  };

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        
        {/* Header Section */}
        <div style={styles.header}>
          <h1 style={styles.title}>Search Movies</h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <div style={styles.searchContainer}>
              <input
                type="text"
                placeholder="Search for movies..."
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
                  ...(isButtonHovered ? styles.searchButtonHover : {})
                }}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
              >
                🔍 Search
              </button>
            </div>
          </form>
        </div>

        {/* Results Info */}
        {searchQuery && !loading && (
          <div style={styles.resultsInfo}>
            <div style={styles.searchQuery}>
              Search results for: "<strong>{searchQuery}</strong>"
            </div>
            <div style={styles.resultsCount}>
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} found
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p>Searching for "{searchQuery}"...</p>
          </div>
        )}

        {/* Movies Grid */}
        {!loading && (
          <div style={styles.moviesGrid}>
            {movies.length === 0 && searchQuery ? (
              <div style={styles.noResults}>
                <h3 style={styles.noResultsTitle}>No movies found</h3>
                <p style={styles.noResultsText}>
                  Try searching for a different movie title
                </p>
              </div>
            ) : (
              movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            )}
          </div>
        )}

        {/* Initial State - No Search */}
        {!searchQuery && !loading && (
          <div style={styles.noResults}>
            <h3 style={styles.noResultsTitle}>Search for Movies</h3>
            <p style={styles.noResultsText}>
              Enter a movie title in the search bar above to find your favorite movies
            </p>
          </div>
        )}
      </div>

      {/* Global Styles */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          /* Mobile Responsive Adjustments */
          @media (max-width: 768px) {
            .search-container {
              flex-direction: column;
              gap: 1rem;
            }
            
            .search-input {
              border-radius: 12px;
            }
            
            .search-button {
              border-radius: 12px;
              width: 100%;
            }
          }

          @media (max-width: 480px) {
            .movies-grid {
              grid-template-columns: 1fr;
              gap: 1rem;
            }
            
            .container {
              padding: 1rem 0.5rem;
            }
          }

          /* Focus states for accessibility */
          input:focus {
            border-color: #e50914 !important;
          }

          button:focus {
            outline: 2px solid #e50914;
            outline-offset: 2px;
          }
        `}
      </style>
    </div>
  );
};

export default SearchResults;