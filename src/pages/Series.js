import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Series = () => {
  const [series, setSeries] = useState([]);
  const [filteredSeries, setFilteredSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Real TV series images from TMDB
  const realSeriesImages = {
    101: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", // Breaking Bad
    102: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg", // Game of Thrones
    103: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg", // The Mandalorian
    104: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", // Stranger Things
    105: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg", // The Crown
    106: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", // Money Heist
    107: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", // The Witcher
    108: "https://image.tmdb.org/t/p/w500/f496cm9enuEsZkSPzCwnTESEK5s.jpg", // Friends
    109: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg", // The Boys
    110: "https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg", // Sherlock
    111: "https://image.tmdb.org/t/p/w500/7Tr4d3xR7u0FuwXf48KBPiVtwKj.jpg", // Black Mirror
    112: "https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg", // The Office
    113: "https://image.tmdb.org/t/p/w500/fv5SUqG18g8lg7UHd7kRJmUYqCr.jpg", // Better Call Saul
    114: "https://image.tmdb.org/t/p/w500/m73b7J6yy5ehP3M7Z8oD2Y7K2aB.jpg", // Ozark
    115: "https://image.tmdb.org/t/p/w500/y6HQ7R7F6L2bXe5T2rH1xTkdHQt.jpg"  // The Expanse
  };

  // Mock user reviews and ratings for each series
  const mockUserReviews = {
    101: [
      { user: "John D.", rating: 5, comment: "Masterpiece! Best TV series ever made.", date: "2023-01-15" },
      { user: "Sarah M.", rating: 5, comment: "Walter White's transformation is incredible.", date: "2023-02-20" },
      { user: "Mike R.", rating: 4, comment: "Intense and gripping till the very end.", date: "2023-03-10" }
    ],
    102: [
      { user: "Emily C.", rating: 5, comment: "Epic fantasy at its finest!", date: "2023-01-08" },
      { user: "Tom B.", rating: 4, comment: "Amazing characters and world-building.", date: "2023-02-14" },
      { user: "Lisa K.", rating: 3, comment: "Great until the final season.", date: "2023-03-22" }
    ],
    103: [
      { user: "Alex P.", rating: 5, comment: "Baby Yoda stole my heart!", date: "2023-01-30" },
      { user: "Maria S.", rating: 4, comment: "Great Star Wars content.", date: "2023-02-18" }
    ],
    104: [
      { user: "Chris T.", rating: 5, comment: "Nostalgic and thrilling!", date: "2023-01-25" },
      { user: "Jessica L.", rating: 4, comment: "Love the 80s vibe and characters.", date: "2023-03-05" }
    ]
  };

  // Extensive mock series data with real images
  const mockSeries = [
    {
      id: 101,
      title: "Breaking Bad",
      overview: "A high school chemistry teacher diagnosed with cancer turns to a life of crime to secure his family's future.",
      poster_path: realSeriesImages[101],
      release_date: "2008-01-20",
      vote_average: 9.5,
      genre: "Drama",
      seasons: 5,
      episodes: 62,
      isTrending: true,
      cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
      director: "Vince Gilligan"
    },
    {
      id: 102,
      title: "Game of Thrones",
      overview: "Nine noble families fight for control over the lands of Westeros.",
      poster_path: realSeriesImages[102],
      release_date: "2011-04-17",
      vote_average: 9.3,
      genre: "Fantasy",
      seasons: 8,
      episodes: 73,
      isTrending: true,
      cast: ["Emilia Clarke", "Kit Harington", "Peter Dinklage"],
      director: "David Benioff"
    },
    {
      id: 103,
      title: "The Mandalorian",
      overview: "The travels of a lone bounty hunter in the outer reaches of the galaxy.",
      poster_path: realSeriesImages[103],
      release_date: "2019-11-12",
      vote_average: 8.8,
      genre: "Sci-Fi",
      seasons: 3,
      episodes: 24,
      isTrending: true,
      cast: ["Pedro Pascal", "Gina Carano", "Carl Weathers"],
      director: "Jon Favreau"
    },
    {
      id: 104,
      title: "Stranger Things",
      overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
      poster_path: realSeriesImages[104],
      release_date: "2016-07-15",
      vote_average: 8.8,
      genre: "Sci-Fi",
      seasons: 5,
      episodes: 42,
      isTrending: true,
      cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
      director: "The Duffer Brothers"
    },
    {
      id: 105,
      title: "The Crown",
      overview: "The reign of Queen Elizabeth II and the events that shaped the second half of the 20th century.",
      poster_path: realSeriesImages[105],
      release_date: "2016-11-04",
      vote_average: 8.7,
      genre: "Drama",
      seasons: 6,
      episodes: 60,
      cast: ["Olivia Colman", "Claire Foy", "Matt Smith"],
      director: "Peter Morgan"
    },
    {
      id: 106,
      title: "Money Heist",
      overview: "A criminal mastermind recruits eight people to pull off the biggest heist in history.",
      poster_path: realSeriesImages[106],
      release_date: "2017-05-02",
      vote_average: 8.3,
      genre: "Action",
      seasons: 5,
      episodes: 41,
      cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
      director: "Álex Pina"
    },
    {
      id: 107,
      title: "The Witcher",
      overview: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny.",
      poster_path: realSeriesImages[107],
      release_date: "2019-12-20",
      vote_average: 8.2,
      genre: "Fantasy",
      seasons: 3,
      episodes: 24,
      cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
      director: "Lauren Schmidt"
    },
    {
      id: 108,
      title: "Friends",
      overview: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
      poster_path: realSeriesImages[108],
      release_date: "1994-09-22",
      vote_average: 8.9,
      genre: "Comedy",
      seasons: 10,
      episodes: 236,
      cast: ["Jennifer Aniston", "Courteney Cox", "Lisa Kudrow"],
      director: "David Crane"
    },
    {
      id: 109,
      title: "The Boys",
      overview: "A group of vigilantes set out to take down corrupt superheroes.",
      poster_path: realSeriesImages[109],
      release_date: "2019-07-26",
      vote_average: 8.7,
      genre: "Action",
      seasons: 4,
      episodes: 32,
      cast: ["Karl Urban", "Jack Quaid", "Antony Starr"],
      director: "Eric Kripke"
    },
    {
      id: 110,
      title: "Sherlock",
      overview: "Modern update finds the famous sleuth and his doctor partner solving crime in 21st century London.",
      poster_path: realSeriesImages[110],
      release_date: "2010-07-25",
      vote_average: 9.1,
      genre: "Crime",
      seasons: 4,
      episodes: 13,
      cast: ["Benedict Cumberbatch", "Martin Freeman", "Andrew Scott"],
      director: "Mark Gatiss"
    },
    {
      id: 111,
      title: "Black Mirror",
      overview: "An anthology series exploring a twisted, high-tech world where humanity's greatest innovations collide.",
      poster_path: realSeriesImages[111],
      release_date: "2011-12-04",
      vote_average: 8.8,
      genre: "Sci-Fi",
      seasons: 6,
      episodes: 27,
      cast: ["Various Artists"],
      director: "Charlie Brooker"
    },
    {
      id: 112,
      title: "The Office",
      overview: "A mockumentary on a group of typical office workers at the Dunder Mifflin paper company.",
      poster_path: realSeriesImages[112],
      release_date: "2005-03-24",
      vote_average: 8.9,
      genre: "Comedy",
      seasons: 9,
      episodes: 188,
      cast: ["Steve Carell", "John Krasinski", "Jenna Fischer"],
      director: "Greg Daniels"
    },
    {
      id: 113,
      title: "Better Call Saul",
      overview: "The trials and tribulations of criminal lawyer Jimmy McGill.",
      poster_path: realSeriesImages[113],
      release_date: "2015-02-08",
      vote_average: 8.8,
      genre: "Drama",
      seasons: 6,
      episodes: 63,
      cast: ["Bob Odenkirk", "Rhea Seehorn", "Jonathan Banks"],
      director: "Vince Gilligan"
    },
    {
      id: 114,
      title: "Ozark",
      overview: "A financial adviser drags his family to the Ozarks to launder money.",
      poster_path: realSeriesImages[114],
      release_date: "2017-07-21",
      vote_average: 8.5,
      genre: "Drama",
      seasons: 4,
      episodes: 44,
      cast: ["Jason Bateman", "Laura Linney", "Julia Garner"],
      director: "Bill Dubuque"
    },
    {
      id: 115,
      title: "The Expanse",
      overview: "In the 24th century, a detective and a rogue ship's captain investigate the case of a missing woman.",
      poster_path: realSeriesImages[115],
      release_date: "2015-12-14",
      vote_average: 8.5,
      genre: "Sci-Fi",
      seasons: 6,
      episodes: 62,
      cast: ["Steven Strait", "Dominique Tipper", "Wes Chatham"],
      director: "Mark Fergus"
    }
  ];

  const genres = ['All', 'Trending', 'Drama', 'Action', 'Sci-Fi', 'Fantasy', 'Comedy', 'Crime'];

  useEffect(() => {
    fetchSeries();
  }, []);

  useEffect(() => {
    filterSeries();
  }, [selectedGenre, series, searchTerm]);

  const fetchSeries = async () => {
    try {
      setTimeout(() => {
        setSeries(mockSeries);
        setLoading(false);
      }, 1000);
    } catch {
      setSeries(mockSeries);
      setError('Using demo series data');
      setLoading(false);
    }
  };

  const filterSeries = () => {
    let filtered = series;

    if (selectedGenre === 'Trending') {
      filtered = filtered.filter(s => s.isTrending);
    } else if (selectedGenre !== 'All') {
      filtered = filtered.filter(s => s.genre === selectedGenre);
    }

    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.overview.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredSeries(filtered);
  };

  const getTrendingSeries = () => {
    return series.filter(s => s.isTrending);
  };

  const handleViewDetails = (series) => {
    setSelectedSeries(series);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedSeries(null);
  };

  // Series Details Modal Component
  const SeriesDetailsModal = ({ series, onClose }) => {
    const userReviews = mockUserReviews[series.id] || [];
    const averageUserRating = userReviews.length > 0 
      ? (userReviews.reduce((sum, review) => sum + review.rating, 0) / userReviews.length).toFixed(1)
      : "No ratings yet";

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
          borderRadius: '12px',
          padding: '2rem',
          maxWidth: '800px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          border: '2px solid #e50914'
        }}>
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: '#e50914',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}
          >
            ×
          </button>

          {/* Series Header */}
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexDirection: window.innerWidth < 768 ? 'column' : 'row' }}>
            <img
              src={series.poster_path}
              alt={series.title}
              style={{
                width: window.innerWidth < 768 ? '100%' : '300px',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
            <div style={{ flex: 1 }}>
              <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '1rem' }}>{series.title}</h2>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <div style={{ background: '#e50914', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                  ⭐ {series.vote_average}/10
                </div>
                <div style={{ background: '#333', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                  {series.genre}
                </div>
                <div style={{ background: '#333', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                  {series.release_date ? new Date(series.release_date).getFullYear() : 'N/A'}
                </div>
              </div>
              <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '1rem' }}>{series.overview}</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <strong style={{ color: '#e50914' }}>Seasons:</strong>
                  <div style={{ color: 'white' }}>{series.seasons}</div>
                </div>
                <div>
                  <strong style={{ color: '#e50914' }}>Episodes:</strong>
                  <div style={{ color: 'white' }}>{series.episodes}</div>
                </div>
                <div>
                  <strong style={{ color: '#e50914' }}>User Rating:</strong>
                  <div style={{ color: 'white' }}>{averageUserRating}/5</div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#e50914' }}>Cast:</strong>
                <div style={{ color: '#ccc', fontSize: '0.9rem' }}>
                  {series.cast?.join(', ') || 'Not available'}
                </div>
              </div>

              <div>
                <strong style={{ color: '#e50914' }}>Director:</strong>
                <div style={{ color: '#ccc', fontSize: '0.9rem' }}>
                  {series.director || 'Not available'}
                </div>
              </div>
            </div>
          </div>

          {/* User Reviews Section */}
          <div style={{ borderTop: '2px solid #333', paddingTop: '2rem' }}>
            <h3 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
              User Reviews ({userReviews.length})
            </h3>
            
            {userReviews.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {userReviews.map((review, index) => (
                  <div
                    key={index}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '1rem',
                      borderRadius: '8px',
                      border: '1px solid #333'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ color: 'white', fontWeight: 'bold' }}>{review.user}</div>
                        <div style={{ display: 'flex', gap: '0.2rem' }}>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} style={{ color: i < review.rating ? '#ffc107' : '#666' }}>
                              ⭐
                            </span>
                          ))}
                        </div>
                      </div>
                      <div style={{ color: '#999', fontSize: '0.8rem' }}>{review.date}</div>
                    </div>
                    <p style={{ color: '#ccc', margin: 0, lineHeight: '1.4' }}>{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
                No reviews yet. Be the first to review this series!
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Series Card Component with Reviews
  const SeriesCard = ({ series, isTrending = false }) => {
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
        {/* Series Poster */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={series.poster_path}
            alt={series.title}
            style={{
              width: '100%',
              height: '220px',
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
              ...(isHovered && { transform: 'scale(1.05)' })
            }}
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/300x400/333333/FFFFFF?text=${encodeURIComponent(series.title)}`;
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
            ⭐ {series.vote_average?.toFixed(1)}
          </div>
        </div>

        {/* Series Info */}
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
            {series.title}
          </h3>
          
          <p style={{
            margin: 0,
            color: '#ccc',
            fontSize: '0.85rem',
            fontWeight: '500'
          }}>
            {series.release_date ? new Date(series.release_date).getFullYear() : 'N/A'}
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
            {series.overview}
          </p>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.7)'
          }}>
            <span>{series.seasons} Season{series.seasons !== 1 ? 's' : ''}</span>
            <span>•</span>
            <span>{series.episodes} Episodes</span>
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

          {/* View Details Button - Now opens detailed view */}
          <button
            onClick={() => handleViewDetails(series)}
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

  // ... (rest of your existing styles and components remain exactly the same)

  // Inline Styles (keeping your existing styles)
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
    seriesGrid: {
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
        <p>Loading amazing series...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        
        {/* Header Section */}
        <div style={styles.header}>
          <h1 style={styles.title}>TV Series</h1>
          <p style={styles.subtitle}>Discover your next binge-worthy obsession</p>
          
          {/* Search Bar */}
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search series..."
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
              {getTrendingSeries().map(series => (
                <SeriesCard key={series.id} series={series} isTrending={true} />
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
            {selectedGenre === 'All' ? 'All Series' : selectedGenre} 
            {searchTerm && ` - Search: "${searchTerm}"`}
            <span style={styles.resultsCount}> ({filteredSeries.length} series)</span>
          </h2>
        </div>

        {/* Error Message */}
        {error && <div style={styles.error}>{error}</div>}

        {/* No Results Message */}
        {filteredSeries.length === 0 && !loading && (
          <div style={styles.noResults}>
            <h3 style={styles.noResultsTitle}>No series found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Series Grid */}
        <div style={styles.seriesGrid}>
          {filteredSeries.map(series => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      </div>

      {/* Series Details Modal */}
      {showDetails && selectedSeries && (
        <SeriesDetailsModal 
          series={selectedSeries} 
          onClose={closeDetails}
        />
      )}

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

export default Series;