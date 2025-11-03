import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const mockMovies = [
    { id: 1, title: "The Avengers", overview: "Earth's mightiest heroes must come together to stop Loki and his alien army from enslaving humanity.", poster_path: "/cezWGskPY5x7GaglTTRN4Fugfb8.jpg", release_date: "2012-05-04", vote_average: 8.0, genre: "Action", isTrending: true },
    { id: 2, title: "The Dark Knight", overview: "Batman faces the Joker, a criminal mastermind who seeks to undermine Batman's influence and create chaos in Gotham City.", poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", release_date: "2008-07-18", vote_average: 9.0, genre: "Action", isTrending: true },
    { id: 3, title: "John Wick", overview: "An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him.", poster_path: "/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg", release_date: "2014-10-24", vote_average: 7.4, genre: "Action" },
    { id: 4, title: "Mad Max: Fury Road", overview: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland.", poster_path: "/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg", release_date: "2015-05-15", vote_average: 7.9, genre: "Action" },
    { id: 5, title: "Die Hard", overview: "A New York City police officer tries to save his wife and several others taken hostage by terrorists during a Christmas party.", poster_path: "/yFihWxQcmqcaBR31QM6Y8gIT2Q5.jpg", release_date: "1988-07-20", vote_average: 8.2, genre: "Action" },
    { id: 6, title: "Inception", overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO's mind.", poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", release_date: "2010-07-16", vote_average: 8.3, genre: "Sci-Fi", isTrending: true },
    { id: 7, title: "Interstellar", overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", release_date: "2014-11-07", vote_average: 8.6, genre: "Sci-Fi" },
    { id: 8, title: "The Matrix", overview: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.", poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", release_date: "1999-03-31", vote_average: 8.7, genre: "Sci-Fi" },
    { id: 9, title: "Blade Runner 2049", overview: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.", poster_path: "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", release_date: "2017-10-06", vote_average: 7.5, genre: "Sci-Fi" },
    { id: 10, title: "Arrival", overview: "A linguist is recruited by the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.", poster_path: "/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg", release_date: "2016-11-11", vote_average: 7.9, genre: "Sci-Fi" },
    { id: 11, title: "The Shawshank Redemption", overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.", poster_path: "/hBcY0fEyccbnTTSPIBhTu88gUzP.jpg", release_date: "1994-09-23", vote_average: 9.3, genre: "Drama", isTrending: true },
    { id: 12, title: "Forrest Gump", overview: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.", poster_path: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", release_date: "1994-07-06", vote_average: 8.8, genre: "Drama" },
    { id: 13, title: "The Godfather", overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.", poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", release_date: "1972-03-24", vote_average: 9.2, genre: "Drama" },
    { id: 14, title: "Parasite", overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", release_date: "2019-05-30", vote_average: 8.5, genre: "Drama" },
    { id: 15, title: "Schindler's List", overview: "In German-occupied Poland during World War II, industrialist Oskar Schindler saves the lives of more than a thousand Jewish refugees.", poster_path: "/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg", release_date: "1993-12-15", vote_average: 9.0, genre: "Drama" },
  ];

  const genres = ['All', 'Trending', 'Action', 'Sci-Fi', 'Drama', 'Crime', 'Comedy', 'Fantasy', 'Horror', 'African'];

  useEffect(() => { fetchMovies(); }, []);
  useEffect(() => { filterMovies(); }, [selectedGenre, movies, searchTerm]);

  const fetchMovies = async () => {
    try {
      setTimeout(() => {
        setMovies(mockMovies);
        setLoading(false);
      }, 1000);
    } catch {
      setMovies(mockMovies);
      setError('Using demo movie data');
      setLoading(false);
    }
  };

  const filterMovies = () => {
    let filtered = movies;
    if (selectedGenre === 'Trending') filtered = filtered.filter(m => m.isTrending);
    else if (selectedGenre === 'African') filtered = filtered.filter(m => m.isAfrican);
    else if (selectedGenre !== 'All') filtered = filtered.filter(m => m.genre === selectedGenre);

    if (searchTerm) filtered = filtered.filter(m =>
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.overview.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredMovies(filtered);
  };

  const getTrendingMovies = () => movies.filter(m => m.isTrending);

  const styles = {
    page: { minHeight: '100vh', background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)', color: 'white', padding: '2rem', fontFamily: 'Arial, sans-serif' },
    loading: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '50vh', gap: '1rem' },
    spinner: { width: '50px', height: '50px', border: '4px solid #333', borderTop: '4px solid #e50914', borderRadius: '50%', animation: 'spin 1s linear infinite' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    headerTitle: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem', background: 'linear-gradient(45deg, #e50914, #ff6b6b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    headerSubtitle: { fontSize: '1.2rem', opacity: 0.8, marginBottom: '2rem' },
    searchContainer: { maxWidth: '500px', margin: '0 auto' },
    searchInput: { width: '100%', padding: '1rem 1.5rem', border: 'none', borderRadius: '50px', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', color: 'white', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease' },
    trendingSection: { marginBottom: '3rem' },
    trendingTitle: { fontSize: '1.8rem', marginBottom: '1.5rem', color: '#ff6b6b' },
    trendingGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
    genreSection: { marginBottom: '2rem' },
    genreTitle: { fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' },
    genreButtons: { display: 'flex', gap: '0.8rem', flexWrap: 'wrap', justifyContent: 'center' },
    genreButton: { padding: '0.8rem 1.5rem', border: '2px solid #333', borderRadius: '25px', background: 'rgba(255, 255, 255, 0.05)', color: 'white', cursor: 'pointer', transition: 'all 0.3s ease', fontWeight: '500' },
    activeGenreButton: { background: '#e50914', borderColor: '#e50914', color: 'white' },
    resultsInfo: { marginBottom: '2rem', textAlign: 'center' },
    resultsTitle: { fontSize: '2rem', marginBottom: '0.5rem' },
    resultsCount: { color: '#e50914', fontSize: '1.2rem' },
    error: { background: 'rgba(255, 152, 0, 0.1)', border: '1px solid #ff9800', color: '#ff9800', padding: '1rem', borderRadius: '8px', textAlign: 'center', marginBottom: '2rem' },
    noResults: { textAlign: 'center', padding: '4rem 2rem', color: 'rgba(255, 255, 255, 0.6)' },
    noResultsTitle: { fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' },
    moviesGrid: { 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
      gap: '1.5rem', 
      padding: '1rem 0',
      justifyContent: 'center'
    }
  };

  if (loading) return (
    <div style={styles.loading}>
      <div style={styles.spinner}></div>
      <p>Loading amazing movies...</p>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Movies</h1>
        <p style={styles.headerSubtitle}>Discover blockbusters, classics, and hidden gems</p>
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              ...styles.searchInput,
              ...(searchTerm ? { background: 'rgba(255, 255, 255, 0.15)', boxShadow: '0 0 20px rgba(229, 9, 20, 0.3)' } : {})
            }}
          />
        </div>
      </div>

      {selectedGenre === 'All' && (
        <section style={styles.trendingSection}>
          <h2 style={styles.trendingTitle}>Trending Now</h2>
          <div style={styles.trendingGrid}>
            {getTrendingMovies().map(movie => <MovieCard key={movie.id} movie={movie} isTrending={true} />)}
          </div>
        </section>
      )}

      <section style={styles.genreSection}>
        <h3 style={styles.genreTitle}>Browse by Genre</h3>
        <div style={styles.genreButtons}>
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              style={{
                ...styles.genreButton,
                ...(selectedGenre === genre ? styles.activeGenreButton : {}),
                ...(selectedGenre === genre ? { transform: 'translateY(-2px)' } : {})
              }}
              onMouseOver={(e) => {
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
            </button>
          ))}
        </div>
      </section>

      <div style={styles.resultsInfo}>
        <h2 style={styles.resultsTitle}>
          {selectedGenre === 'All' ? 'All Movies' : selectedGenre}
          {searchTerm && ` - Search: "${searchTerm}"`}
          <span style={styles.resultsCount}> ({filteredMovies.length} movies)</span>
        </h2>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {filteredMovies.length === 0 && !loading && (
        <div style={styles.noResults}>
          <h3 style={styles.noResultsTitle}>No movies found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      <div style={styles.moviesGrid}>
        {filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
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

export default Movies;