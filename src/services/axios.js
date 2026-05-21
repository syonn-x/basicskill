import axios from 'axios';

// Deteksi environment
const isWeb = typeof window !== 'undefined' && window.location;

// Untuk web browser, gunakan localhost
// Untuk mobile, gunakan IP address
const BASE_URL = isWeb 
  ? 'http://localhost/BasicSkill-app/api'
  : 'http://10.61.4.8/BasicSkill-app/api';

console.log('[Axios] Environment:', isWeb ? 'Web Browser' : 'Mobile');
console.log('[Axios] Base URL:', BASE_URL);

const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Debug request
instance.interceptors.request.use(
  (config) => {
    console.log('[API Request]', config.method?.toUpperCase(), config.baseURL + config.url);
    console.log('[API Request] Data:', config.data);
    return config;
  },
  (error) => {
    console.log('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Debug response
instance.interceptors.response.use(
  (response) => {
    console.log('[API Response]', response.status, response.data);
    return response;
  },
  (error) => {
    console.log('[API Error]', error?.code, '-', error?.message);
    if (error.response) {
      console.log('[API Error Response]', error.response.status, error.response.data);
    }
    return Promise.reject(error);
  }
);

export default instance;
