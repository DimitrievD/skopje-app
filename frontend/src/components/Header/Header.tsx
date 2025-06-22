import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import styles from './Header.module.css';

// Try to import the logo image, with fallback handling
let logoImage: string;
try {
    logoImage = require('../../assets/YourSkopjeNewLogo.png').default || require('../../assets/YourSkopjeNewLogo.png');
} catch (error) {
    console.warn('Logo image not found, will use fallback');
    logoImage = '/images/YourSkopjeNewLogo.png'; // Fallback to public path
}

const Header: React.FC = () => {
    const { user, logout, loading, canCreateEvents } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const handleRippleClick = (event: React.MouseEvent<HTMLElement>) => {
        const element = event.currentTarget;
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    };

    return (
        <header className={`${styles.mainHeader} fade-in-up`}>            <Link 
                to="/" 
                className={`${styles.logo} micro-interaction animate-gradient-shift`}
                onClick={handleRippleClick}
            >                <img 
                    src={logoImage} 
                    alt="YourSkopje New Logo" 
                    className={styles.logoImage}
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                        console.error('Logo image failed to load:', logoImage);
                        // Fallback to text if image fails
                        e.currentTarget.style.display = 'none';
                        const textElement = document.createElement('span');
                        textElement.textContent = 'YOURSKOPJE';
                        textElement.className = styles.logoText || '';
                        e.currentTarget.parentNode?.appendChild(textElement);
                    }}
                    onLoad={() => {
                        console.log('Logo image loaded successfully');
                    }}
                />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className={`${styles.mainNav} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
                {!loading && (
                    <>
                        <Link 
                            to="/" 
                            className={`${styles.navLink} micro-interaction hover-bounce`}
                            onClick={handleRippleClick}
                        >
                            Home
                        </Link>
                        <Link 
                            to="/calendar" 
                            className={`${styles.navLink} micro-interaction hover-pulse`}
                            onClick={handleRippleClick}
                        >
                            Calendar
                        </Link>
                        {user ? (
                            <>
                                {canCreateEvents() && (
                                    <>
                                        <Link 
                                            to="/create-event" 
                                            className={`${styles.navLink} micro-interaction hover-wiggle`}
                                            onClick={handleRippleClick}
                                        >
                                            Create Event
                                        </Link>
                                        <Link 
                                            to="/my-events" 
                                            className={`${styles.navLink} micro-interaction hover-heartbeat`}
                                            onClick={handleRippleClick}
                                        >
                                            My Events
                                        </Link>
                                    </>
                                )}
                                <span className={`${styles.userGreeting} animate-text-reveal`}>
                                    Hi, {user.email}
                                </span>
                                <button 
                                    onClick={(e) => {
                                        handleRippleClick(e);
                                        handleLogout();
                                    }} 
                                    className={`${styles.navButton} btn-emotional hover-bounce`}
                                >
                                    Logout
                                </button>
                            </>                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className={`${styles.navLink} btn-emotional micro-interaction`}
                                    onClick={handleRippleClick}
                                >
                                    Login
                                </Link>
                            </>
                        )}
                    </>
                )}
            </nav>

            {/* Mobile hamburger menu */}
            <div 
                className={`${styles.hamburgerMenu} micro-interaction`} 
                onClick={(e) => {
                    handleRippleClick(e);
                    toggleMobileMenu();
                }}
            >
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
            </div>
        </header>
    );
};

export default Header;