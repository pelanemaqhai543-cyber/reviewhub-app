import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const TVShows = () => {
  const [tvShows, setTvShows] = useState([]);
  const [filteredShows, setFilteredShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Real TV shows data with images
  const mockTVShows = [
    {
      id: 1,
      title: "Breaking Bad",
      overview: "A high school chemistry teacher diagnosed with cancer turns to a life of crime to secure his family's future.",
      poster_path: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      release_date: "2008-01-20",
      vote_average: 9.5,
      genre: "Drama",
      seasons: 5,
      episodes: 62,
      isTrending: true
    },
    {
      id: 2,
      title: "Game of Thrones",
      overview: "Nine noble families fight for control over the lands of Westeros.",
      poster_path: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
      release_date: "2011-04-17",
      vote_average: 9.3,
      genre: "Fantasy",
      seasons: 8,
      episodes: 73,
      isTrending: true
    },
    {
      id: 3,
      title: "Stranger Things",
      overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
      poster_path: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
      release_date: "2016-07-15",
      vote_average: 8.8,
      genre: "Sci-Fi",
      seasons: 5,
      episodes: 42,
      isTrending: true
    },
    {
      id: 4,
      title: "The Mandalorian",
      overview: "The travels of a lone bounty hunter in the outer reaches of the galaxy.",
      poster_path: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg",
      release_date: "2019-11-12",
      vote_average: 8.8,
      genre: "Sci-Fi",
      seasons: 3,
      episodes: 24
    },
    {
      id: 5,
      title: "The Crown",
      overview: "The reign of Queen Elizabeth II and the events that shaped the second half of the 20th century.",
      poster_path: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg",
      release_date: "2016-11-04",
      vote_average: 8.7,
      genre: "Drama",
      seasons: 6,
      episodes: 60
    },
    {
      id: 6,
      title: "Money Heist",
      overview: "A criminal mastermind recruits eight people to pull off the biggest heist in history.",
      poster_path: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
      release_date: "2017-05-02",
      vote_average: 8.3,
      genre: "Action",
      seasons: 5,
      episodes: 41
    }
  ];

  const genres = ['All', 'Trending', 'Drama', 'Fantasy', 'Sci-Fi', 'Action', 'Comedy', 'Crime'];

  useEffect(() => {
    fetchTVShows();
  }, []);

  useEffect(() => {
    filterShows();
  }, [selectedGenre, tvShows, searchTerm]);

  const fetchTVShows = async () => {
    try {
      setTimeout(() => {
        setTvShows(mockTVShows);
        setLoading(false);
      }, 1000);
    } catch {
      setTvShows(mockTVShows);
      setError('Using demo TV show data');
      setLoading(false);
    }
  };

  const filterShows = () => {
    let filtered = tvShows;

    if (selectedGenre === 'Trending') {
      filtered = filtered.filter(show => show.isTrending);
    } else if (selectedGenre !== 'All') {
      filtered = filtered.filter(show => show.genre === selectedGenre);
    }

    if (searchTerm) {
      filtered = filtered.filter(show => 
        show.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        show.overview.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredShows(filtered);
  };

  const getTrendingShows = () => {
    return tvShows.filter(show => show.isTrending);
  };

  // TV Show Card Component
  const TVShowCard = ({ show, isTrending = false }) => {
    const [reviews, setReviews] = useState([]);
    const [reviewText, setReviewText] = useState('');
    const [rating, setRating] = useState('');
    const [editingIndex, setEditingIndex] = useState(null);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!reviewText.trim() || !rating) return;

      const newReview = { text: reviewText, rating };

      if (editingIndex !== null) {
        const updated = [...reviews];
        updated[editingIndex] = newReview;
        setReviews(updated);
        setEditingIndex(null);
      } else {
        setReviews([...reviews, newReview]);
      }

      setReviewText('');
      setRating('');
      setShowReviewForm(false);
    };

    const handleEdit = (index) => {
      setEditingIndex(index);
      setReviewText(reviews[index].text);
      setRating(reviews[index].rating);
      setShowReviewForm(true);
    };

    const handleDelete = (index) => {
      setReviews(reviews.filter((_, i) => i !== index));
    };

    const cancelEdit = () => {
      setEditingIndex(null);
      setReviewText('');
      setRating('');
      setShowReviewForm(false);
    };

    return (
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: isTrending ? '2px solid #e50914' : '1px solid rgba(255, 255, 255, 0.1)',
          cursor: 'pointer',
          height: 'fit-content',
          minHeight: '520px',
          transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
          boxShadow: isHovered ? '0 10px 25px rgba(229, 9, 20, 0.3)' : '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* TV Show Poster */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={show.poster_path}
            alt={show.title}
            style={{
              width: '100%',
              height: '220px',
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
              ...(isHovered && { transform: 'scale(1.05)' })
            }}
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/300x400/333333/FFFFFF?text=${encodeURIComponent(show.title)}`;
            }}
          />
          {isTrending && (
            <div style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              backgroundColor: '#e50914',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.7rem',
              fontWeight: 'bold'
            }}>
              TRENDING
            </div>
          )}
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}>
            ⭐ {show.vote_average}/10
          </div>
        </div>

        {/* TV Show Info */}
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h3 style={{
            fontWeight: 'bold',
            fontSize: '1rem',
            margin: 0,
            color: '#fff',
            lineHeight: '1.3',
            height: '2.6rem',
            overflow: 'hidden'
          }}>
            {show.title}
          </h3>
          
          <p style={{
            margin: 0,
            color: '#ccc',
            fontSize: '0.85rem',
            fontWeight: '500'
          }}>
            {show.release_date ? new Date(show.release_date).getFullYear() : 'N/A'}
          </p>

          <p style={{
            margin: 0,
            color: '#999',
            fontSize: '0.8rem',
            lineHeight: '1.4',
            height: '3.2rem',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {show.overview}
          </p>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.7)'
          }}>
            <span>{show.seasons} Season{show.seasons !== 1 ? 's' : ''}</span>
            <span>•</span>
            <span>{show.episodes} Episodes</span>
          </div>

          {/* Review Toggle Button */}
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            style={{
              padding: '0.4rem 0.8rem',
              backgroundColor: 'transparent',
              border: '1px solid #e50914',
              color: '#e50914',
              borderRadius: '6px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              marginTop: '0.5rem'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e50914';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#e50914';
            }}
          >
            {showReviewForm ? 'Cancel Review' : 'Add Review'}
          </button>

          {/* Review Form */}
          {showReviewForm && (
            <form onSubmit={handleSubmit} style={{ marginTop: '0.5rem' }}>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your review..."
                style={{
                  width: '100%',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  padding: '0.5rem',
                  border: '1px solid #444',
                  marginBottom: '0.5rem',
                  resize: 'vertical',
                  minHeight: '50px',
                  fontFamily: 'inherit',
                  backgroundColor: '#2a2a2a',
                  color: 'white'
                }}
              />
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                style={{
                  width: '100%',
                  fontSize: '0.75rem',
                  padding: '0.5rem',
                  borderRadius: '6px',
                  border: '1px solid #444',
                  marginBottom: '0.5rem',
                  fontFamily: 'inherit',
                  backgroundColor: '#2a2a2a',
                  color: 'white'
                }}
              >
                <option value="">Select Rating</option>
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r} value={r}>
                    {r} ⭐
                  </option>
                ))}
              </select>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '0.4rem',
                    backgroundColor: '#e50914',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#b2070f'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#e50914'}
                >
                  {editingIndex !== null ? 'Update' : 'Submit'}
                </button>
                {editingIndex !== null && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    style={{
                      padding: '0.4rem 0.8rem',
                      backgroundColor: '#666',
                      border: 'none',
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: '0.75rem',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Reviews List */}
          {reviews.length > 0 && (
            <div style={{
              backgroundColor: '#2a2a2a',
              borderRadius: '6px',
              padding: '0.6rem',
              fontSize: '0.75rem',
              maxHeight: '80px',
              overflowY: 'auto',
              marginTop: '0.5rem'
            }}>
              <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '0.8rem', color: '#fff' }}>
                Your Reviews ({reviews.length})
              </h4>
              {reviews.map((rev, index) => (
                <div
                  key={index}
                  style={{
                    borderBottom: '1px solid #444',
                    paddingBottom: '0.4rem',
                    marginBottom: '0.4rem'
                  }}
                >
                  <p style={{ margin: '0 0 0.2rem 0', fontWeight: '500', color: '#fff' }}>
                    ⭐ {rev.rating}/5
                  </p>
                  <p style={{ margin: '0 0 0.2rem 0', color: '#ccc', fontSize: '0.7rem' }}>
                    {rev.text}
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => handleEdit(index)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#4dabf7',
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(index)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ff6b6b',
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* View Details Button */}
          <button
            onClick={() => alert(`View details for ${show.title}`)}
            style={{
              width: '100%',
              padding: '0.6rem',
              backgroundColor: '#e50914',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '0.8rem',
              textAlign: 'center',
              marginTop: 'auto',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#b2070f'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#e50914'}
          >
            View Details
          </button>
        </div>
      </div>
    );
  };

  // Styles
  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
      color: 'white',
      padding: '2rem 1rem'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #e50914, #ff6b6b)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: 'clamp(1rem, 3vw, 1.2rem)',
      opacity: 0.8,
      marginBottom: '2rem'
    },
    searchContainer: {
      maxWidth: '500px',
      margin: '0 auto 2rem'
    },
    searchInput: {
      width: '100%',
      padding: '1rem 1.5rem',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'white',
      fontSize: '1rem',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    searchInputFocus: {
      borderColor: '#e50914',
      background: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 0 20px rgba(229, 9, 20, 0.3)'
    },
    trendingSection: {
      marginBottom: '3rem'
    },
    sectionTitle: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      color: '#ff6b6b'
    },
    trendingGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem'
    },
    genreSection: {
      marginBottom: '2rem',
      textAlign: 'center'
    },
    genreTitle: {
      fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
      marginBottom: '1rem',
      color: '#fff'
    },
    genreButtons: {
      display: 'flex',
      gap: '0.8rem',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginBottom: '2rem'
    },
    genreButton: {
      padding: '0.8rem 1.5rem',
      border: '2px solid #333',
      borderRadius: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500',
      fontSize: 'clamp(0.8rem, 2vw, 1rem)'
    },
    activeGenreButton: {
      background: '#e50914',
      borderColor: '#e50914',
      color: 'white',
      transform: 'translateY(-2px)'
    },
    resultsInfo: {
      marginBottom: '2rem',
      textAlign: 'center'
    },
    resultsTitle: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      marginBottom: '0.5rem'
    },
    resultsCount: {
      color: '#e50914',
      fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'
    },
    showsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      padding: '1rem 0'
    },
    loading: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '50vh',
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
    error: {
      background: 'rgba(255, 152, 0, 0.1)',
      border: '1px solid #ff9800',
      color: '#ff9800',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center',
      marginBottom: '2rem'
    },
    noResults: {
      textAlign: 'center',
      padding: '4rem 2rem',
      color: 'rgba(255, 255, 255, 0.6)'
    },
    noResultsTitle: {
      fontSize: '1.5rem',
      marginBottom: '1rem',
      color: '#fff'
    }
  };

  const [isSearchFocused, setIsSearchFocused] = useState(false);

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Loading amazing TV shows...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        
        {/* Header Section */}
        <div style={styles.header}>
          <h1 style={styles.title}>TV Shows</h1>
          <p style={styles.subtitle}>Discover your next binge-worthy obsession</p>
          
          {/* Search Bar */}
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search TV shows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              style={{
                ...styles.searchInput,
                ...(isSearchFocused ? styles.searchInputFocus : {})
              }}
            />
          </div>
        </div>

        {/* Trending Section */}
        {selectedGenre === 'All' && (
          <section style={styles.trendingSection}>
            <h2 style={styles.sectionTitle}>🔥 Trending Now</h2>
            <div style={styles.trendingGrid}>
              {getTrendingShows().map(show => (
                <TVShowCard key={show.id} show={show} isTrending={true} />
              ))}
            </div>
          </section>
        )}

        {/* Genre Filter */}
        <section style={styles.genreSection}>
          <h3 style={styles.genreTitle}>Browse by Genre</h3>
          <div style={styles.genreButtons}>
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                style={{
                  ...styles.genreButton,
                  ...(selectedGenre === genre ? styles.activeGenreButton : {})
                }}
                onMouseEnter={(e) => {
                  if (selectedGenre !== genre) {
                    e.target.style.borderColor = '#e50914';
                    e.target.style.background = 'rgba(229, 9, 20, 0.1)';
                    e.target.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (selectedGenre !== genre) {
                    e.target.style.borderColor = '#333';
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.transform = 'translateY(0)';
                  }
                }}
              >
                {genre}
                {genre === 'Trending' && ' 🔥'}
              </button>
            ))}
          </div>
        </section>

        {/* Results Info */}
        <div style={styles.resultsInfo}>
          <h2 style={styles.resultsTitle}>
            {selectedGenre === 'All' ? 'All TV Shows' : selectedGenre} 
            {searchTerm && ` - Search: "${searchTerm}"`}
            <span style={styles.resultsCount}> ({filteredShows.length} shows)</span>
          </h2>
        </div>

        {/* Error Message */}
        {error && <div style={styles.error}>{error}</div>}

        {/* No Results Message */}
        {filteredShows.length === 0 && !loading && (
          <div style={styles.noResults}>
            <h3 style={styles.noResultsTitle}>No TV shows found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* TV Shows Grid */}
        <div style={styles.showsGrid}>
          {filteredShows.map(show => (
            <TVShowCard key={show.id} show={show} />
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default TVShows;