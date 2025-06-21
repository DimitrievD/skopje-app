import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatTimeToHHMM } from '../utils/timeUtils';
import { trackInteraction, trackEventAction } from '../services/trackingService';
import useTracking from '../hooks/useTracking';
import styles from './HomePage.module.css';

interface MenuItem {
    id: number;
    label: string;
    url?: string;
    submenu?: MenuItem[];
}

interface HeroCard {
    id: number;
    title: string;
    subtitle?: string;
    link?: string;
    background_color?: string;
}

interface Event {
    id: number;
    name: string;
    start_date: string;
    start_time?: string;
    price?: number;
    currency?: string;
    location?: string;
}

interface HomePageData {
    menuItems: MenuItem[];
    heroCards: HeroCard[];
    weekendEvents: Event[];
    featuredEvents: Event[];
}

const HomePage: React.FC = () => {
    // Initialize tracking
    const track = useTracking();
    
    const [data, setData] = useState<HomePageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchHomePageData();
    }, []);

    const fetchHomePageData = async () => {
        try {
            const response = await fetch('/api/homepage');
            if (!response.ok) {
                throw new Error('Failed to fetch homepage data');
            }
            const homePageData = await response.json();
            setData(homePageData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price?: number, currency?: string) => {
        if (!price || price === 0) return 'Free';
        return `${currency === 'EUR' ? '€' : currency === 'USD' ? '$' : ''}${price}`;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { 
            day: 'numeric', 
            month: 'short' 
        });
    };

    const handleHeroCardClick = (card: HeroCard) => {
        // Track hero card interaction
        trackInteraction('hero_card', 'click', {
            card_id: card.id,
            card_title: card.title,
            destination: card.link
        });
        
        if (card.link) {
            navigate(card.link);
        }
    };

    const handleEventClick = (event: Event) => {
        // Track event interaction
        trackEventAction('view_details', event.id, event.name);
        navigate(`/events/${event.id}`);
    };

    const handleMenuClick = (menuItem: MenuItem) => {
        // Track menu interaction
        trackInteraction('main_menu', 'click', {
            menu_id: menuItem.id,
            menu_label: menuItem.label,
            has_submenu: !!menuItem.submenu?.length
        });
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.error}>
                <p>Error: {error}</p>
                <button onClick={fetchHomePageData}>Try Again</button>
            </div>
        );
    }

    if (!data) {
        return <div className={styles.error}>No data available</div>;
    }

    return (
        <div className={styles.homePage}>
            <header className={styles.header}>
                <h1 className={styles.logo}>This is Skopje</h1>
                <nav>
                    <ul className={styles.menu}>
                        {data.menuItems.map(item => (
                            <li key={item.id} className={styles.menuItem}>
                                {item.url ? (
                                    <Link to={item.url}>{item.label}</Link>
                                ) : (
                                    <span>{item.label}</span>
                                )}
                                {item.submenu && item.submenu.length > 0 && (
                                    <ul className={styles.submenu}>
                                        {item.submenu.map(subItem => (
                                            <li key={subItem.id}>
                                                {subItem.url ? (
                                                    <Link to={subItem.url}>{subItem.label}</Link>
                                                ) : (
                                                    <span>{subItem.label}</span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            <section className={styles.hero}>
                {data.heroCards.map(card => (
                    <Link 
                        key={card.id} 
                        to={card.link || '#'} 
                        className={styles.heroCard}
                        style={{ backgroundColor: card.background_color || '#3B82F6' }}
                        onClick={() => handleHeroCardClick(card)}
                    >
                        <h2>{card.title}</h2>
                        {card.subtitle && <p>{card.subtitle}</p>}
                    </Link>
                ))}
            </section>

            <section className={styles.events}>
                <h2>Weekend tips: {formatDate(new Date().toISOString())} – {formatDate(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString())}</h2>
                <ul className={styles.eventList}>
                    {data.weekendEvents.map(event => (
                        <li key={event.id} className={styles.eventItem}>
                            <div className={styles.eventDate}>
                                {formatDate(event.start_date)}
                            </div>
                            <div className={styles.eventInfo}>
                                <h3>{event.name}</h3>
                                <span className={styles.eventPrice}>
                                    {formatPrice(event.price, event.currency)}
                                </span>
                                {event.location && (
                                    <span className={styles.eventLocation}>
                                        @ {event.location}
                                    </span>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {data.featuredEvents && data.featuredEvents.length > 0 && (
                <section className={styles.featured}>
                    <h2>Featured Events</h2>
                    <div className={styles.featuredGrid}>                        {data.featuredEvents.slice(0, 6).map(event => (
                            <div key={event.id} className={styles.featuredCard}>
                                <h3>{event.name}</h3>
                                <p className={styles.featuredDate}>
                                    {formatDate(event.start_date)}
                                    {event.start_time && ` at ${formatTimeToHHMM(event.start_time)}`}
                                </p>
                                <p className={styles.featuredPrice}>
                                    {formatPrice(event.price, event.currency)}
                                </p>
                                {event.location && (
                                    <p className={styles.featuredLocation}>
                                        {event.location}
                                    </p>
                                )}
                                <button 
                                    className={styles.moreInfoBtn}
                                    onClick={() => handleEventClick(event)}
                                >
                                    More Info
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}            <footer className={styles.footer}>
                <p>© 2025 This is Skopje</p>
                <ul className={styles.footerLinks}>
                    <li><Link to="/privacy">Privacy</Link></li>
                    <li><Link to="/terms">Terms</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>                <div className={styles.socials}>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialLink}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialLink}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                    </a>
                    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={styles.socialLink}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                        </svg>
                    </a>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;