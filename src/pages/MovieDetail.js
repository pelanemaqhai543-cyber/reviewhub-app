import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const MovieDetail = ({ user }) => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);

  // Mock movie details
  const mockMovies = {
    1: {
      id: 1,
      title: "The Avengers",
      overview: "Earth's mightiest heroes must come together and learn to fight as a team when Loki and his alien army threaten the world.",
      poster_path: "/cezWGskPY5x7GaglTTRN4Fugfb8.jpg",
      release_date: "2012-05-04",
      vote_average: 7.5,
      runtime: 143,
      genres: [{ id: 1, name: 'Action' }, { id: 2, name: 'Adventure' }, { id: 3, name: 'Sci-Fi' }]
    },
    2: {
      id: 2,
      title: "Inception",
      overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      release_date: "2010-07-16",
      vote_average: 8.3,
      runtime: 148,
      genres: [{ id: 1, name: 'Action' }, { id: 2, name: 'Adventure' }, { id: 3, name: 'Sci-Fi' }]
    },
    3: {
      id: 3,
      title: "The Dark Knight",
      overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
      poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      release_date: "2008-07-18",
      vote_average: 9.0,
      runtime: 152,
      genres: [{ id: 1, name: 'Action' }, { id: 2, name: 'Crime' }, { id: 3, name: 'Drama' }]
    },
    4: {
      id: 4,
      title: "Interstellar",
      overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      release_date: "2014-11-07",
      vote_average: 8.6,
      runtime: 169,
      genres: [{ id: 1, name: 'Adventure' }, { id: 2, name: 'Drama' }, { id: 3, name: 'Sci-Fi' }]
    }
  };

  // Mock reviews
  const mockReviews = [
    {
      id: 'review-1',
      movieId: parseInt(id),
      userId: 'user123',
      userName: 'Movie Critic',
      rating: 4,
      comment: 'This is a great movie with amazing performances! The storyline was engaging and the characters were well-developed.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'review-2',
      movieId: parseInt(id),
      userId: 'user456',
      userName: 'Film Enthusiast',
      rating: 5,
      comment: 'Absolutely loved it! The cinematography was stunning and the acting was top-notch. Highly recommended!',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  useEffect(() => {
    fetchMovieDetails();
    fetchReviews();
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(`/api/movies/${id}`);
      setMovie(response.data);
    } catch (error) {
      console.log('Backend not available, using mock data for movie details');
      // Use mock data if backend fails
      setMovie(mockMovies[id] || mockMovies[1]);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`/api/movies/${id}/reviews`);
      setReviews(response.data);
    } catch (error) {
      console.log('Backend not available, using mock reviews');
      // Use mock reviews if backend fails
      setReviews(mockReviews);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container text-center py-5">
        <h2>Movie not found</h2>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  // In the MovieDetail component, replace the posterUrl line:
const posterUrl = movie.poster_path 
  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  : `data:image/svg+xml;base64,${btoa(`
    <svg width="500" height="750" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e9ecef"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
            font-family="Arial" font-size="20" fill="#6c757d">No Image Available</text>
    </svg>
  `)}`;

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-4 mb-4">
          <img 
            src={posterUrl} 
            className="img-fluid rounded shadow" 
            alt={movie.title}
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
        <div className="col-md-8">
          <h1>{movie.title}</h1>
          <div className="mb-3">
            <span className="badge bg-primary me-2">
              {new Date(movie.release_date).getFullYear()}
            </span>
            <span className="badge bg-secondary me-2">
              {movie.runtime} min
            </span>
            <span className="badge bg-success">
              <i className="fas fa-star me-1"></i>
              {movie.vote_average?.toFixed(1)}
            </span>
          </div>
          
          <p className="lead">{movie.overview}</p>
          
          <div className="mb-4">
            <strong>Genres:</strong>{' '}
            {movie.genres?.map(genre => genre.name).join(', ')}
          </div>

          {user && (
            <Link 
              to={`/write-review/${movie.id}`}
              className="btn btn-success btn-lg"
            >
              <i className="fas fa-edit me-2"></i>
              Write a Review
            </Link>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="row mt-5">
        <div className="col-12">
          <h3>Reviews ({reviews.length})</h3>
          {reviews.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No reviews yet. Be the first to review this movie!</p>
              {user && (
                <Link to={`/write-review/${movie.id}`} className="btn btn-success">
                  Write First Review
                </Link>
              )}
            </div>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="card mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="card-title">{review.userName}</h6>
                    <div className="text-warning">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      <span className="text-muted ms-1">({review.rating}/5)</span>
                    </div>
                  </div>
                  <p className="card-text mt-2">{review.comment}</p>
                  <small className="text-muted">
                    Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;