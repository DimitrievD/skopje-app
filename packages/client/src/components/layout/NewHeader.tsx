import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import { useAuth } from '../../AuthContext';
import '../NewHomepage.css';

const NewHeader: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  
  const navigation = [
    { name: 'Home', href: '/' },    { name: 'Calendar', href: '/calendar' },
    { name: 'Map', href: '/map' },
    { name: 'See & Do', href: '/see-and-do' },
    { name: 'Events', href: '/events' },
    { name: 'Culture', href: '/culture' },
    { name: 'Recreation', href: '/recreation' },  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="new-header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/">
              <img
                src="/images/YourSkopjeNewLogo.png"
                alt="YourSkopje"                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const textElement = document.createElement('span');
                  textElement.textContent = 'YourSkopje';
                  textElement.className = 'logo-text';
                  target.parentNode?.appendChild(textElement);
                }}
              />
            </Link>
          </div>          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="nav-link"
              >
                {item.name}
              </Link>
            ))}
          </nav>          {/* Right side items */}
          <div className="header-actions">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Login/Logout Button */}
            {!loading && (
              user ? (
                <div className="auth-section">
                  <span className="user-greeting">
                    {user.email.split('@')[0]}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="logout-btn"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="login-btn"
                >
                  Login
                </Link>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <div className="mobile-menu-button">
            <button
              onClick={toggleMobileMenu}
              className="menu-toggle"
            >
              <svg className="menu-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="mobile-nav">
          <div className="mobile-nav-container">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}              {/* Mobile Language Switcher */}
            <div className="mobile-language-selector">
              <LanguageSwitcher />
            </div>
            
            {/* Mobile Login/Logout */}
            {!loading && (
              user ? (
                <div className="mobile-auth-section">
                  <span className="mobile-user-greeting">
                    Welcome, {user.email.split('@')[0]}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="mobile-logout-btn"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="mobile-login-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default NewHeader;
