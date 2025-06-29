import React from 'react';
import '../components/NewHomepage.css';

const NewHomePageWithCSS: React.FC = () => {
  return (
    <div className="new-homepage">
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-main-col">
                <div className="main-banner">
                  <h1>Welcome to YourSkopje</h1>
                  <p>Discover the best events, culture, and experiences in Skopje, Macedonia</p>
                  <button className="cta-button">Explore Events</button>
                </div>
              </div>
              <div className="hero-grid-col">
                <div className="grid-item">
                  <h3>Events</h3>
                  <p>Find amazing events happening in Skopje</p>
                </div>
                <div className="grid-item">
                  <h3>Culture</h3>
                  <p>Explore the rich cultural heritage</p>
                </div>
                <div className="grid-item">
                  <h3>Tourism</h3>
                  <p>Discover beautiful places to visit</p>
                </div>
                <div className="grid-item">
                  <h3>Food</h3>
                  <p>Taste the local cuisine</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="content-section">
          <div className="container">
            <h2>What would you like to do?</h2>
            <div className="content-grid">
              <div className="content-card">
                <h3>Calendar</h3>
                <p>Check out upcoming events</p>
                <a href="/calendar">View Calendar →</a>
              </div>
              <div className="content-card">
                <h3>Tourism</h3>
                <p>Explore tourist attractions</p>
                <a href="/tourism">Explore Tourism →</a>
              </div>
              <div className="content-card">
                <h3>Culture</h3>
                <p>Experience local culture</p>
                <a href="/culture">Discover Culture →</a>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="quick-links">
          <div className="container">
            <h2>Quick Access</h2>
            <div className="links-grid">
              <a href="/login" className="link-button">Login</a>
              <a href="/register" className="link-button">Register</a>
              <a href="/about" className="link-button">About</a>
              <a href="/contact" className="link-button">Contact</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default NewHomePageWithCSS;
