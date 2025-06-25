/**
 * Frontend configuration utility
 * Handles environment-specific settings
 */

export const config = {
  // API Configuration - Use proxy in development, full URL as fallback
  apiUrl: process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000/api' : '/api'),
  
  // Google Services
  googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
  googleClientId: process.env.REACT_APP_GOOGLE_CLIENT_ID || '',
  
  // App Configuration
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  version: process.env.REACT_APP_VERSION || 'development',
  
  // Feature Flags
  enableMaps: Boolean(process.env.REACT_APP_GOOGLE_MAPS_API_KEY),
  enableOAuth: Boolean(process.env.REACT_APP_GOOGLE_CLIENT_ID),
};

export default config;
