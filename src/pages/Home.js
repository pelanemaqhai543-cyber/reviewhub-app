import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import axios from 'axios';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mock data
  const mockMovies = [
    { 
      id: 1, 
      title: "The Dark Knight", 
      overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.", 
      poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", 
      release_date: "2008-07-18", 
      vote_average: 9.0 
    },
    { 
      id: 2, 
      title: "Spider-Man: No Way Home", 
      overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.", 
      poster_path: "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", 
      release_date: "2021-12-15", 
      vote_average: 8.1 
    },
    { 
      id: 3, 
      title: "Inception", 
      overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", 
      poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", 
      release_date: "2010-07-16", 
      vote_average: 8.3 
    },
    { 
      id: 4, 
      title: "Interstellar", 
      overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", 
      poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", 
      release_date: "2014-11-07", 
      vote_average: 8.6 
    },
  ];

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get('/api/movies/popular');
      setMovies(response.data.results.slice(0, 8));
    } catch {
      setMovies(mockMovies);
      setError('Using demo movie data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display:'flex', justifyContent:'center', padding:'5rem' }}>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily:'Arial, sans-serif' }}>
      {/* Hero Section with Spider-Man: No Way Home Background */}
      <section style={{
        position: 'relative',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: '#fff',
        padding: '12rem 2rem',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        {/* Main Title */}
        <h1 style={{
          fontSize: 'clamp(3rem, 6vw, 6rem)',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          background: 'linear-gradient(45deg, #e50914, #ff6b6b, #ff8e53)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          lineHeight: '1.2'
        }}>
          Welcome to MovieHub
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
          marginBottom: '3rem',
          maxWidth: '600px',
          lineHeight: '1.6',
          opacity: '0.9',
          textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
        }}>
          Discover, explore, and enjoy the world of cinema
        </p>

       {/* Search Movies Button */}
<Link 
  to="/search" 
  style={{
    padding: 'clamp(0.6rem, 1.5vw, 1rem) clamp(1.2rem, 2.5vw, 2rem)',
    backgroundColor: '#e50914',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '40px',
    fontWeight: 'bold',
    fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
    display: 'inline-block',
    transition: 'all 0.3s ease',
    border: '2px solid transparent',
    boxShadow: '0 6px 18px rgba(229, 9, 20, 0.4)',
    position: 'relative',
    overflow: 'hidden'
  }}
  onMouseEnter={(e) => {
    e.target.style.backgroundColor = '#b2070f';
    e.target.style.transform = 'translateY(-2px)';
    e.target.style.boxShadow = '0 8px 25px rgba(229, 9, 20, 0.5)';
  }}
  onMouseLeave={(e) => {
    e.target.style.backgroundColor = '#e50914';
    e.target.style.transform = 'translateY(0)';
    e.target.style.boxShadow = '0 6px 18px rgba(229, 9, 20, 0.4)';
  }}
>

          <span style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.8rem',
            position: 'relative',
            zIndex: '2'
          }}>
            🔍 Search Movies
          </span>
        </Link>

        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2s infinite'
        }}>
          <div style={{
            width: '30px',
            height: '50px',
            border: '2px solid #fff',
            borderRadius: '15px',
            position: 'relative'
          }}>
            <div style={{
              width: '4px',
              height: '10px',
              backgroundColor: '#fff',
              borderRadius: '2px',
              position: 'absolute',
              top: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              animation: 'scroll 2s infinite'
            }}></div>
          </div>
        </div>
      </section>

      {/* Popular Movies Section */}
      <section style={{ 
        padding: '4rem 2rem', 
        backgroundColor: '#0a0a0a',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            textAlign: 'center',
            marginBottom: '3rem',
            background: 'linear-gradient(45deg, #e50914, #ff6b6b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 'bold'
          }}>
            Popular Movies
          </h2>
          
          {error && (
            <div style={{ 
              textAlign: 'center', 
              color: '#ff9800', 
              marginBottom: '2rem',
              padding: '1rem',
              backgroundColor: 'rgba(255, 152, 0, 0.1)',
              borderRadius: '8px',
              border: '1px solid #ff9800'
            }}>
              {error}
            </div>
          )}
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch'
          }}>
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Animations */}
      <style>
        {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateX(-50%) translateY(0);
            }
            40% {
              transform: translateX(-50%) translateY(-10px);
            }
            60% {
              transform: translateX(-50%) translateY(-5px);
            }
          }

          @keyframes scroll {
            0% {
              transform: translateX(-50%) translateY(0);
              opacity: 1;
            }
            100% {
              transform: translateX(-50%) translateY(20px);
              opacity: 0;
            }
          }

          /* Responsive adjustments */
          @media (max-width: 768px) {
            .hero-section {
              padding: 8rem 1rem !important;
              min-height: 80vh !important;
            }
            
            .movies-grid {
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)) !important;
              gap: 1.5rem !important;
            }
          }

          @media (max-width: 480px) {
            .hero-section {
              padding: 6rem 1rem !important;
            }
            
            .movies-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Home;