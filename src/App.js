import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Home from './pages/Home';
import Movies from './pages/Movies'; // Import Movies page
import Series from './pages/Series'; // Import Series page
import MovieDetail from './pages/MovieDetail';
import MyReviews from './pages/MyReviews';
import SearchResults from './pages/SearchResults';
import WriteReview from './pages/WriteReview';
import TVShows from './pages/TVShows'; // Import TVShows page
import MyStuff from './pages/MyStuff'; // Import MyStuff page

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Check authentication state
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Auth state changed:', firebaseUser);
      
      if (firebaseUser) {
        // User is signed in with Firebase
        const token = await firebaseUser.getIdToken();
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          token: token
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('User logged in:', userData);
      } else {
        // User is signed out
        setUser(null);
        localStorage.removeItem('user');
        console.log('User logged out');
      }
      
      setAuthChecked(true);
      setLoading(false);
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  const handleLogin = async (userData) => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const userWithToken = {
        ...userData,
        token: token
      };
      setUser(userWithToken);
      localStorage.setItem('user', JSON.stringify(userWithToken));
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setUser(null);
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Inline Styles
  const styles = {
    app: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
      color: 'white'
    },
    loadingSpinner: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
      color: 'white'
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '4px solid #333',
      borderTop: '4px solid #e50914',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    loadingText: {
      marginTop: '1rem',
      fontSize: '1.1rem',
      color: 'rgba(255, 255, 255, 0.8)'
    },
    main: {
      minHeight: 'calc(100vh - 80px)',
      padding: '0'
    }
  };

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div style={styles.loadingSpinner}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading Showmax...</p>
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
  }

  return (
    <Router>
      <div style={styles.app}>
        <Navbar user={user} onLogout={handleLogout} />
        <main style={styles.main}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/series" element={<Series />} />
            <Route path="/tv-shows" element={<TVShows />} />
            <Route path="/my-stuff" element={<MyStuff />} />
            <Route path="/movie/:id" element={<MovieDetail user={user} />} />
            <Route path="/search" element={<SearchResults />} />
            
            {/* Protected routes - require authentication */}
            <Route 
              path="/my-reviews" 
              element={
                user ? <MyReviews user={user} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/write-review/:movieId" 
              element={
                user ? <WriteReview user={user} /> : <Navigate to="/login" replace />
              } 
            />
            
            {/* Auth routes - redirect if already logged in */}
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={
                user ? <Navigate to="/" replace /> : <Register onLogin={handleLogin} />
              } 
            />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Responsive Styles */}
        <style>
          {`
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }

            body {
              font-family: 'Arial', sans-serif;
              background: linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%);
              color: white;
              line-height: 1.6;
            }

            /* Responsive Design */
            @media (max-width: 1200px) {
              .container {
                padding: 0 1.5rem;
              }
            }

            @media (max-width: 768px) {
              .container {
                padding: 0 1rem;
              }
              
              .grid-container {
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1rem;
              }
              
              .page-header h1 {
                font-size: 2rem;
              }
              
              .page-header p {
                font-size: 1rem;
              }
            }

            @media (max-width: 480px) {
              .container {
                padding: 0 0.5rem;
              }
              
              .grid-container {
                grid-template-columns: 1fr;
                gap: 1rem;
              }
              
              .page-header h1 {
                font-size: 1.8rem;
                text-align: center;
              }
              
              .page-header p {
                font-size: 0.9rem;
                text-align: center;
              }
              
              .filter-buttons {
                justify-content: center;
              }
              
              .filter-button {
                padding: 0.5rem 1rem;
                font-size: 0.8rem;
              }
            }

            /* Scrollbar Styling */
            ::-webkit-scrollbar {
              width: 8px;
            }

            ::-webkit-scrollbar-track {
              background: #1a1a1a;
            }

            ::-webkit-scrollbar-thumb {
              background: #e50914;
              border-radius: 4px;
            }

            ::-webkit-scrollbar-thumb:hover {
              background: #f40612;
            }

            /* Selection Styling */
            ::selection {
              background: #e50914;
              color: white;
            }

            /* Focus Styling */
            button:focus,
            input:focus,
            select:focus,
            textarea:focus {
              outline: 2px solid #e50914;
              outline-offset: 2px;
            }

            /* Smooth Scrolling */
            html {
              scroll-behavior: smooth;
            }

            /* Image Loading States */
            img {
              transition: opacity 0.3s ease;
            }

            img[data-loading="true"] {
              opacity: 0.3;
            }

            img[data-loading="false"] {
              opacity: 1;
            }

            /* Card Hover Effects */
            .movie-card,
            .series-card {
              transition: all 0.3s ease;
            }

            .movie-card:hover,
            .series-card:hover {
              transform: translateY(-8px);
              box-shadow: 0 20px 40px rgba(229, 9, 20, 0.3);
            }

            /* Loading Animation for Cards */
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            .movie-card,
            .series-card {
              animation: fadeInUp 0.6s ease forwards;
            }

            /* Staggered Animation for Grid Items */
            .movie-card:nth-child(1) { animation-delay: 0.1s; }
            .movie-card:nth-child(2) { animation-delay: 0.2s; }
            .movie-card:nth-child(3) { animation-delay: 0.3s; }
            .movie-card:nth-child(4) { animation-delay: 0.4s; }
            .movie-card:nth-child(5) { animation-delay: 0.5s; }
            .movie-card:nth-child(6) { animation-delay: 0.6s; }

            .series-card:nth-child(1) { animation-delay: 0.1s; }
            .series-card:nth-child(2) { animation-delay: 0.2s; }
            .series-card:nth-child(3) { animation-delay: 0.3s; }
            .series-card:nth-child(4) { animation-delay: 0.4s; }
            .series-card:nth-child(5) { animation-delay: 0.5s; }
            .series-card:nth-child(6) { animation-delay: 0.6s; }

            /* Mobile Navigation Improvements */
            @media (max-width: 768px) {
              .mobile-menu-open {
                overflow: hidden;
              }
              
              .mobile-menu-open body {
                overflow: hidden;
              }
            }

            /* Performance Optimizations */
            .movie-card img,
            .series-card img {
              will-change: transform;
            }

            /* High DPI Screen Support */
            @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
              .movie-card img,
              .series-card img {
                image-rendering: -webkit-optimize-contrast;
              }
            }
          `}
        </style>
      </div>
    </Router>
  );
}

export default App;