import React from 'react';

const MinimalNewHomePage: React.FC = () => {
  return (
    <div className="new-homepage" style={{ padding: '20px', minHeight: '100vh' }}>
      <main>
        {/* Hero Section */}
        <section style={{ backgroundColor: '#f8f9fa', padding: '40px 20px', textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#333' }}>Welcome to YourSkopje</h1>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '30px' }}>
            Discover the best events, culture, and experiences in Skopje, Macedonia
          </p>
          <button style={{ 
            backgroundColor: '#007bff', 
            color: 'white', 
            padding: '12px 24px', 
            border: 'none', 
            borderRadius: '5px',
            fontSize: '1.1rem',
            cursor: 'pointer'
          }}>
            Explore Events
          </button>
        </section>

        {/* Content Sections */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', marginBottom: '15px' }}>What would you like to do?</h2>
            <p style={{ color: '#666', marginBottom: '15px' }}>Discover amazing activities and events in Skopje</p>
            <a href="/calendar" style={{ color: '#007bff', textDecoration: 'none' }}>View Calendar →</a>
          </div>
          
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', marginBottom: '15px' }}>Recreation & Fun</h2>
            <p style={{ color: '#666', marginBottom: '15px' }}>Find recreational activities and entertainment</p>
            <a href="/tourism" style={{ color: '#007bff', textDecoration: 'none' }}>Explore Tourism →</a>
          </div>
          
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', marginBottom: '15px' }}>Culture</h2>
            <p style={{ color: '#666', marginBottom: '15px' }}>Experience the rich culture of Skopje</p>
            <a href="/culture" style={{ color: '#007bff', textDecoration: 'none' }}>Discover Culture →</a>
          </div>
        </section>

        {/* Quick Links */}
        <section style={{ backgroundColor: '#343a40', color: 'white', padding: '30px 20px', borderRadius: '8px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Quick Access</h2>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/login" style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px' }}>Login</a>
            <a href="/register" style={{ backgroundColor: '#28a745', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px' }}>Register</a>
            <a href="/about" style={{ backgroundColor: '#17a2b8', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px' }}>About</a>
            <a href="/contact" style={{ backgroundColor: '#ffc107', color: 'black', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px' }}>Contact</a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MinimalNewHomePage;
