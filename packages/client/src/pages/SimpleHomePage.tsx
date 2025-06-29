import React from 'react';

const SimpleHomePage: React.FC = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: 'white', minHeight: '100vh' }}>
      <h1>Simple Home Page - Client Working!</h1>
      <p>This is a simplified version to test if routing works.</p>
      
      <div style={{ marginTop: '20px' }}>
        <h2>Test Navigation:</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
          <a href="/login" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Login</a>
          <a href="/register" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Register</a>
          <a href="/calendar" style={{ padding: '10px', backgroundColor: '#17a2b8', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Calendar</a>
          <a href="/tourism" style={{ padding: '10px', backgroundColor: '#ffc107', color: 'black', textDecoration: 'none', borderRadius: '4px' }}>Tourism</a>
          <a href="/debug" style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Debug</a>
        </div>
      </div>
    </div>
  );
};

export default SimpleHomePage;
