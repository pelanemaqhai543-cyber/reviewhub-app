import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie, isTrending = false }) => {
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Get storage key for this movie's reviews
  const storageKey = `movie_reviews_${movie.id}`;

  // Load reviews from localStorage on component mount
  useEffect(() => {
    const savedReviews = localStorage.getItem(storageKey);
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, [storageKey]);

  // Save reviews to localStorage whenever reviews change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }, [reviews, storageKey]);

  const getPosterUrl = (posterPath) => {
    if (posterPath && posterPath.startsWith('/')) {
      return `https://image.tmdb.org/t/p/w300${posterPath}`;
    }
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#333"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
              font-family="Arial" font-size="16" fill="#fff">No Image</text>
      </svg>
    `)}`;
  };

  const posterUrl = getPosterUrl(movie.poster_path);

  // Add or update a review
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim() || !rating) return;

    const newReview = { 
      text: reviewText, 
      rating,
      movieId: movie.id,
      movieTitle: movie.title,
      date: new Date().toISOString()
    };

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
        width: '100%',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#1a1a1a',
        border: isTrending ? '2px solid #e50914' : '1px solid #333',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        height: 'fit-content',
        minHeight: '480px',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(229, 9, 20, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
      }}
    >
      {/* Movie Poster */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          src={posterUrl}
          alt={movie.title}
          style={{ 
            width: '100%', 
            height: '220px', 
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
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
          ⭐ {movie.vote_average?.toFixed(1)}
        </div>
      </div>

      {/* Movie Info */}
      <div style={{ 
        padding: '1rem', 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
        <h3 style={{
          fontWeight: 'bold',
          fontSize: '1rem',
          margin: 0,
          color: '#fff',
          lineHeight: '1.3',
          height: '2.6rem',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {movie.title}
        </h3>
        
        <p style={{
          margin: 0,
          color: '#ccc',
          fontSize: '0.85rem',
          fontWeight: '500'
        }}>
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>

        <p style={{
          margin: 0,
          color: '#999',
          fontSize: '0.8rem',
          lineHeight: '1.4',
          flex: 1,
          height: '3.2rem',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {movie.overview}
        </p>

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
              My Reviews ({reviews.length})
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
        <Link
          to={`/movie/${movie.id}`}
          style={{
            display: 'block',
            padding: '0.6rem',
            backgroundColor: '#e50914',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            fontSize: '0.8rem',
            textAlign: 'center',
            marginTop: 'auto',
            transition: 'background-color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#b2070f'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#e50914'}
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;