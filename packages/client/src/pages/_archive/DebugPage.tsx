import React from 'react';

const DebugPage: React.FC = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1>Debug Page - Client is Working!</h1>
      <p>This is a simple test to verify React is rendering correctly.</p>
      <p>Current URL: {window.location.href}</p>
      <p>Environment: {import.meta.env.MODE}</p>
      <p>API URL: {import.meta.env.VITE_API_BASE_URL}</p>
      
      <h2>Test Links:</h2>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/login">Login</a></li>
        <li><a href="/register">Register</a></li>
      </ul>
    </div>
  );
};

export default DebugPage;
