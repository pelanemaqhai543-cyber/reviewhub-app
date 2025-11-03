import React, { useState, useEffect } from 'react';

const MyStuff = () => {
  const [activeTab, setActiveTab] = useState('reviews');
  const [myReviews, setMyReviews] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Mock data for user's content
  useEffect(() => {
    // Simulate loading user data
    const userReviews = [
      {
        id: 1,
        title: "The Dark Knight",
        type: "movie",
        rating: 5,
        review: "Absolutely incredible! Heath Ledger's performance as Joker is legendary.",
        date: "2024-01-15",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
      },
      {
        id: 2,
        title: "Breaking Bad",
        type: "tv",
        rating: 5,
        review: "Masterpiece from start to finish. The character development is unmatched.",
        date: "2024-01-10",
        poster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"
      },
      {
        id: 3,
        title: "Inception",
        type: "movie",
        rating: 4,
        review: "Mind-bending and visually stunning. Christopher Nolan at his best.",
        date: "2024-01-05",
        poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
      }
    ];

    const userWatchlist = [
      {
        id: 1,
        title: "Interstellar",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        addedDate: "2024-01-12"
      },
      {
        id: 2,
        title: "Stranger Things",
        type: "tv",
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        addedDate: "2024-01-08"
      },
      {
        id: 3,
        title: "The Mandalorian",
        type: "tv",
        poster: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg",
        addedDate: "2024-01-03"
      }
    ];

    const userFavorites = [
      {
        id: 1,
        title: "The Shawshank Redemption",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/hBcY0fEyccbnTTSPIBhTu88gUzP.jpg",
        addedDate: "2024-01-01"
      },
      {
        id: 2,
        title: "Game of Thrones",
        type: "tv",
        poster: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
        addedDate: "2023-12-28"
      }
    ];

    setMyReviews(userReviews);
    setWatchlist(userWatchlist);
    setFavorites(userFavorites);
  }, []);

  const handleDeleteReview = (reviewId) => {
    setMyReviews(myReviews.filter(review => review.id !== reviewId));
  };

  const handleRemoveFromWatchlist = (itemId) => {
    setWatchlist(watchlist.filter(item => item.id !== itemId));
  };

  const handleRemoveFromFavorites = (itemId) => {
    setFavorites(favorites.filter(item => item.id !== itemId));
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
    tabs: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      marginBottom: '3rem',
      flexWrap: 'wrap'
    },
    tab: {
      padding: '1rem 2rem',
      border: '2px solid #333',
      borderRadius: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500',
      fontSize: '1.1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    activeTab: {
      background: '#e50914',
      borderColor: '#e50914',
      color: 'white',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(229, 9, 20, 0.4)'
    },
    content: {
      minHeight: '400px'
    },
    reviewCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      gap: '1.5rem',
      alignItems: 'flex-start'
    },
    itemCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      gap: '1.5rem',
      alignItems: 'center'
    },
    poster: {
      width: '80px',
      height: '120px',
      objectFit: 'cover',
      borderRadius: '8px'
    },
    reviewContent: {
      flex: 1
    },
    reviewHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '0.5rem'
    },
    reviewTitle: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      margin: 0,
      color: 'white'
    },
    reviewType: {
      background: '#333',
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '500'
    },
    reviewRating: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '0.5rem'
    },
    reviewText: {
      color: '#ccc',
      lineHeight: '1.5',
      marginBottom: '1rem'
    },
    reviewDate: {
      color: '#666',
      fontSize: '0.9rem'
    },
    deleteButton: {
      padding: '0.5rem 1rem',
      background: 'transparent',
      border: '1px solid #e50914',
      color: '#e50914',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    deleteButtonHover: {
      background: '#e50914',
      color: 'white'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      color: 'rgba(255, 255, 255, 0.6)'
    },
    emptyStateTitle: {
      fontSize: '1.5rem',
      marginBottom: '1rem',
      color: '#fff'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      marginBottom: '3rem'
    },
    statCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '12px',
      padding: '2rem',
      textAlign: 'center',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#e50914',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#ccc',
      fontSize: '1rem'
    }
  };

  const [hoverStates, setHoverStates] = useState({});

  const handleMouseEnter = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: true }));
  };

  const handleMouseLeave = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: false }));
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#ffc107' : '#666' }}>
        ⭐
      </span>
    ));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        
        {/* Header Section */}
        <div style={styles.header}>
          <h1 style={styles.title}>My Stuff</h1>
          <p style={styles.subtitle}>Manage your reviews, watchlist, and favorites</p>
        </div>

        {/* Stats Overview */}
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{myReviews.length}</div>
            <div style={styles.statLabel}>Reviews Written</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{watchlist.length}</div>
            <div style={styles.statLabel}>In Watchlist</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{favorites.length}</div>
            <div style={styles.statLabel}>Favorites</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('reviews')}
            style={{
              ...styles.tab,
              ...(activeTab === 'reviews' ? styles.activeTab : {})
            }}
          >
            📝 My Reviews
          </button>
          <button
            onClick={() => setActiveTab('watchlist')}
            style={{
              ...styles.tab,
              ...(activeTab === 'watchlist' ? styles.activeTab : {})
            }}
          >
            📋 Watchlist
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            style={{
              ...styles.tab,
              ...(activeTab === 'favorites' ? styles.activeTab : {})
            }}
          >
            ❤️ Favorites
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <>
              {myReviews.length === 0 ? (
                <div style={styles.emptyState}>
                  <h3 style={styles.emptyStateTitle}>No Reviews Yet</h3>
                  <p>Start reviewing movies and TV shows to see them here!</p>
                </div>
              ) : (
                myReviews.map(review => (
                  <div key={review.id} style={styles.reviewCard}>
                    <img src={review.poster} alt={review.title} style={styles.poster} />
                    <div style={styles.reviewContent}>
                      <div style={styles.reviewHeader}>
                        <div>
                          <h3 style={styles.reviewTitle}>{review.title}</h3>
                          <span style={styles.reviewType}>
                            {review.type === 'movie' ? '🎞️ Movie' : '📺 TV Show'}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteReview(review.id)}
                          style={{
                            ...styles.deleteButton,
                            ...(hoverStates[`delete-${review.id}`] ? styles.deleteButtonHover : {})
                          }}
                          onMouseEnter={() => handleMouseEnter(`delete-${review.id}`)}
                          onMouseLeave={() => handleMouseLeave(`delete-${review.id}`)}
                        >
                          Delete
                        </button>
                      </div>
                      <div style={styles.reviewRating}>
                        {renderStars(review.rating)}
                        <span>({review.rating}/5)</span>
                      </div>
                      <p style={styles.reviewText}>{review.review}</p>
                      <div style={styles.reviewDate}>
                        Reviewed on {new Date(review.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {/* Watchlist Tab */}
          {activeTab === 'watchlist' && (
            <>
              {watchlist.length === 0 ? (
                <div style={styles.emptyState}>
                  <h3 style={styles.emptyStateTitle}>Watchlist Empty</h3>
                  <p>Add movies and TV shows to your watchlist to track what you want to watch!</p>
                </div>
              ) : (
                watchlist.map(item => (
                  <div key={item.id} style={styles.itemCard}>
                    <img src={item.poster} alt={item.title} style={styles.poster} />
                    <div style={{ flex: 1 }}>
                      <h3 style={styles.reviewTitle}>{item.title}</h3>
                      <span style={styles.reviewType}>
                        {item.type === 'movie' ? '🎞️ Movie' : '📺 TV Show'}
                      </span>
                      <div style={styles.reviewDate}>
                        Added on {new Date(item.addedDate).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFromWatchlist(item.id)}
                      style={{
                        ...styles.deleteButton,
                        ...(hoverStates[`watchlist-${item.id}`] ? styles.deleteButtonHover : {})
                      }}
                      onMouseEnter={() => handleMouseEnter(`watchlist-${item.id}`)}
                      onMouseLeave={() => handleMouseLeave(`watchlist-${item.id}`)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </>
          )}

          {/* Favorites Tab */}
          {activeTab === 'favorites' && (
            <>
              {favorites.length === 0 ? (
                <div style={styles.emptyState}>
                  <h3 style={styles.emptyStateTitle}>No Favorites Yet</h3>
                  <p>Mark movies and TV shows as favorites to see them here!</p>
                </div>
              ) : (
                favorites.map(item => (
                  <div key={item.id} style={styles.itemCard}>
                    <img src={item.poster} alt={item.title} style={styles.poster} />
                    <div style={{ flex: 1 }}>
                      <h3 style={styles.reviewTitle}>{item.title}</h3>
                      <span style={styles.reviewType}>
                        {item.type === 'movie' ? '🎞️ Movie' : '📺 TV Show'}
                      </span>
                      <div style={styles.reviewDate}>
                        Favorited on {new Date(item.addedDate).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFromFavorites(item.id)}
                      style={{
                        ...styles.deleteButton,
                        ...(hoverStates[`favorite-${item.id}`] ? styles.deleteButtonHover : {})
                      }}
                      onMouseEnter={() => handleMouseEnter(`favorite-${item.id}`)}
                      onMouseLeave={() => handleMouseLeave(`favorite-${item.id}`)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyStuff;