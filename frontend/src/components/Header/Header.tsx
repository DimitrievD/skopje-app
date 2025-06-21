import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
    const { user, logout, loading } = useAuth();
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

    return (
        <header className={styles.mainHeader}>
            <Link to="/" className={styles.logo}>YOURSKOPJE</Link>
            
            {/* Desktop Navigation */}
            <nav className={`${styles.mainNav} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
                {!loading && (
                    <>
                        <Link to="/" className={styles.navLink}>Home</Link>
                        <Link to="/calendar" className={styles.navLink}>Calendar</Link>
                        {user ? (
                            <>
                                {user.role === 'creator' && (
                                    <>
                                        <Link to="/create-event" className={styles.navLink}>Create Event</Link>
                                        <Link to="/my-events" className={styles.navLink}>My Events</Link>
                                    </>
                                )}
                                <span className={styles.userGreeting}>Hi, {user.email}</span>
                                <button onClick={handleLogout} className={styles.navButton}>Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className={styles.navLink}>Login</Link>
                                <Link to="/register" className={styles.navLink}>Register</Link>
                            </>
                        )}
                    </>
                )}
            </nav>

            {/* Mobile hamburger menu */}
            <div className={styles.hamburgerMenu} onClick={toggleMobileMenu}>
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
                <div className={`${styles.bar} ${mobileMenuOpen ? styles.active : ''}`}></div>
            </div>
        </header>
    );
};

export default Header;