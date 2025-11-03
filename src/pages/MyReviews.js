// src/pages/MyReviews.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MyReviews = () => {
  const [allReviews, setAllReviews] = useState([]);

  useEffect(() => {
    // Get all reviews from localStorage
    const getAllReviews = () => {
      const reviews = [];
      
      // Loop through all localStorage keys
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        
        // Check if it's a movie review key
        if (key && key.startsWith('movie_reviews_')) {
          const movieReviews = JSON.parse(localStorage.getItem(key) || '[]');
          const movieId = key.replace('movie_reviews_', '');
          
          // Add movieId to each review and push to all reviews
          movieReviews.forEach(review => {
            reviews.push({
              ...review,
              storageKey: key,
              movieId: movieId
            });
          });
        }
      }
      
      // Sort by date (newest first)
      return reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    setAllReviews(getAllReviews());
  }, []);

  const handleDeleteReview = (reviewIndex, storageKey) => {
    const movieReviews = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const updatedReviews = movieReviews.filter((_, index) => index !== reviewIndex);
    
    if (updatedReviews.length === 0) {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    }
    
    // Update state
    setAllReviews(prev => prev.filter((_, index) => index !== reviewIndex));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (allReviews.length === 0) {
    return (
      <div style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '2rem',
        backgroundColor: '#0a0a0a',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center', maxWidth: '500px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '1rem',
            background: 'linear-gradient(45deg, #e50914, #ff6b6b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            My Reviews
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#ccc', 
            marginBottom: '2rem' 
          }}>
            You haven't written any reviews yet.
          </p>
          <Link 
            to="/"
            style={{
              padding: '1rem 2rem',
              backgroundColor: '#e50914',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              transition: 'background-color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#b2070f'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#e50914'}
          >
            Browse Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      backgroundColor: '#0a0a0a',
      color: 'white'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '2rem',
          background: 'linear-gradient(45deg, #e50914, #ff6b6b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textAlign: 'center'
        }}>
          My Reviews ({allReviews.length})
        </h1>

        <div style={{ 
          display: 'grid', 
          gap: '1.5rem',
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))'
        }}>
          {allReviews.map((review, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#1a1a1a',
                borderRadius: '12px',
                padding: '1.5rem',
                border: '1px solid #333',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
              }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '1rem'
              }}>
                <h3 style={{ 
                  fontSize: '1.3rem', 
                  margin: 0, 
                  color: 'white',
                  flex: 1
                }}>
                  {review.movieTitle}
                </h3>
                <Link
                  to={`/movie/${review.movieId}`}
                  style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: 'transparent',
                    border: '1px solid #e50914',
                    color: '#e50914',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    marginLeft: '1rem',
                    transition: 'all 0.3s ease'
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
                  View Movie
                </Link>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '0.5rem',
                gap: '0.5rem'
              }}>
                <span style={{ 
                  fontSize: '1rem', 
                  fontWeight: 'bold',
                  color: '#ffd700'
                }}>
                  ⭐ {review.rating}/5
                </span>
                <span style={{ 
                  fontSize: '0.8rem', 
                  color: '#999' 
                }}>
                  {formatDate(review.date)}
                </span>
              </div>

              <p style={{ 
                margin: 0, 
                color: '#ccc', 
                lineHeight: '1.5',
                fontSize: '0.9rem'
              }}>
                {review.text}
              </p>

              <button
                onClick={() => handleDeleteReview(index, review.storageKey)}
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'transparent',
                  border: '1px solid #ff6b6b',
                  color: '#ff6b6b',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#ff6b6b';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#ff6b6b';
                }}
              >
                Delete Review
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyReviews;