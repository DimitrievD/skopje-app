/**
 * Frontend configuration utility
 * Handles environment-specific settings
 */

export const config = {
  // API Configuration - Use Vite env vars first, fallback to React env vars
  apiUrl: import.meta.env.VITE_API_BASE_URL || process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:8000/api' : '/api'),
  
  // Google Services - Support both Vite and React env vars
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
  
  // App Configuration
  isDevelopment: import.meta.env.DEV || process.env.NODE_ENV === 'development',
  isProduction: import.meta.env.PROD || process.env.NODE_ENV === 'production',
  
  // Feature Flags
};

export default config;
