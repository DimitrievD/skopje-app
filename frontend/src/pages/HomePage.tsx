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
    };    const handleEventClick = (event: Event) => {
        // Track event interaction
        trackEventAction('view_details', event.id, event.name);
        navigate(`/event/${event.id}`);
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
                                </button>                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default HomePage;