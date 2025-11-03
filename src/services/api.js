import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-url.com' 
  : 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const getAuthToken = async () => {
  // Get token from Firebase Auth
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.token;
};

export const movieAPI = {
  getPopular: () => api.get('/api/movies/popular'),
  search: (query) => api.get(`/api/movies/search?query=${query}`),
  getDetails: (id) => api.get(`/api/movies/${id}`),
  getReviews: (id) => api.get(`/api/movies/${id}/reviews`),
};

export const reviewAPI = {
  create: (reviewData) => api.post('/api/reviews', reviewData),
  update: (id, reviewData) => api.put(`/api/reviews/${id}`, reviewData),
  delete: (id) => api.delete(`/api/reviews/${id}`),
  getUserReviews: () => api.get('/api/users/reviews'),
};

export const healthCheck = () => api.get('/api/health');

export default api;