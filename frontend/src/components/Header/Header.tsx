import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className={styles.mainHeader}>
            <Link to="/" className={styles.logo}>YOURSKOPJE</Link>
            <nav className={styles.mainNav}>
                {!loading && (
                    <>
                        {user ? (
                            <>
                                {user.role === 'creator' && <Link to="/create-event" className={styles.navLink}>Create Event</Link>}
                                <span className={styles.navLink}>Hi, {user.email}</span>
                                <button onClick={handleLogout} className={styles.navButton}>Logout</button>
                            </>
                        ) : (
                            <Link to="/login" className={styles.navLink}>Login</Link>
                        )}
                    </>
                )}
                <div className={styles.hamburgerMenu}>
                    <div className={styles.bar}></div><div className={styles.bar}></div><div className={styles.bar}></div>
                </div>
            </nav>
        </header>
    );
};

export default Header;