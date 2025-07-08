/**
 * Frontend configuration utility
 * Handles environment-specific settings
 */

export const config = {
  // API Configuration - Use Vite env vars first, fallback to React env vars
  apiUrl: import.meta.env.VITE_API_BASE_URL || process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:8000/api/v1' : '/api/v1'),
  
  // App Configuration
  isDevelopment: import.meta.env.DEV || process.env.NODE_ENV === 'development',
  isProduction: import.meta.env.PROD || process.env.NODE_ENV === 'production',
  
  // Feature Flags
};

export default config;
