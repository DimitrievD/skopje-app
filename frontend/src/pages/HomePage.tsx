import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatTimeToHHMM } from '../utils/timeUtils';
import { getHeroCardColorScheme } from '../utils/colorUtils';
import { trackInteraction, trackEventAction } from '../services/trackingService';
import useTracking from '../hooks/useTracking';
import { useAnimation, useParallax } from '../hooks/useAnimations';
import { homepageApi, Event as FeaturedEvent, Article as FeaturedArticle } from '../services/homepageApi';

// Import new components
import Hero from '../components/ui/Hero';
import EventCard from '../components/cards/EventCard';
import ArticleCard from '../components/cards/ArticleCard';
import ContentGrid from '../components/layout/ContentGrid';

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
    // New fields for enhanced homepage
    featuredEventsNew: FeaturedEvent[];
    featuredArticles: FeaturedArticle[];
}

const HomePage: React.FC = () => {
    // Initialize tracking and animations
    const track = useTracking();
    const heroAnimation = useAnimation({ threshold: 0.3 });
    const menuAnimation = useAnimation({ threshold: 0.2, delay: 200 });
    const eventsAnimation = useAnimation({ threshold: 0.1, delay: 400 });
    const parallaxRef = useParallax(0.3);
      const [data, setData] = useState<HomePageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // New state for enhanced homepage features
    const [featuredEvents, setFeaturedEvents] = useState<FeaturedEvent[]>([]);
    const [featuredArticles, setFeaturedArticles] = useState<FeaturedArticle[]>([]);
    const [newDataLoading, setNewDataLoading] = useState(true);
    
    const navigate = useNavigate();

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
        ripple.style.background = 'radial-gradient(circle, rgba(215, 35, 35, 0.4) 0%, transparent 70%)';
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
    };    useEffect(() => {
        fetchHomePageData();
        fetchNewHomePageData();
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

    const fetchNewHomePageData = async () => {
        try {
            setNewDataLoading(true);
            
            // Fetch featured events and articles in parallel
            const [eventsData, articlesData] = await Promise.all([
                homepageApi.getFeaturedEvents(4),
                homepageApi.getFeaturedArticles(3)
            ]);
            
            setFeaturedEvents(eventsData);
            setFeaturedArticles(articlesData);
        } catch (err) {
            console.error('Error fetching new homepage data:', err);
            // Don't show error for new features, just log it
        } finally {
            setNewDataLoading(false);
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
    };    const handleHeroCardClick = (card: HeroCard) => {
        // Track hero card interaction
        trackInteraction('hero_card', 'click', {
            card_id: card.id,
            card_title: card.title,
            destination: card.link
        });
        
        if (card.link) {
            // Map hero card links to actual routes
            const routeMapping: { [key: string]: string } = {
                '/plan': '/tourism',           // Plan your trip -> Tourism page
                '/study': '/about',            // Study in Skopje -> About page
                '/moving': '/about',           // Make Skopje my home -> About page
                '/recreation': '/calendar',    // Recreation & Fun -> Calendar page
                '/events?category=technology': '/calendar',
                '/events?category=culture': '/culture',
                '/events?category=business': '/calendar',
                '/events?category=food-drink': '/food'
            };
            
            const targetRoute = routeMapping[card.link] || card.link;
            
            // Check if the route exists
            const existingRoutes = [
                '/', '/login', '/register', '/verify-email', '/forgot-password', 
                '/reset-password', '/calendar', '/tourism', '/culture', '/food', 
                '/about', '/contact', '/privacy', '/terms', '/help', '/my-events', 
                '/create-event', '/admin/analytics'
            ];
            
            if (existingRoutes.includes(targetRoute) || targetRoute.startsWith('/event/')) {
                navigate(targetRoute);
            } else {
                // Fallback to calendar page for unknown routes
                navigate('/calendar');
            }
        }
    };const handleEventClick = (event: Event) => {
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
    };    if (loading) {
        return (
            <div className={`${styles.loading} fade-in-up`}>
                <div className="skeleton" style={{ 
                    height: '60px', 
                    marginBottom: '2rem',
                    borderRadius: 'var(--border-radius)' 
                }}>
                </div>
                <div className="skeleton" style={{ 
                    height: '200px', 
                    marginBottom: '2rem',
                    borderRadius: 'var(--border-radius)' 
                }}>
                </div>
                <div className="skeleton" style={{ 
                    height: '300px',
                    borderRadius: 'var(--border-radius)' 
                }}>
                </div>
                <p className="loading-dots">Loading homepage</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`${styles.error} card-emotional fade-in-up`}>
                <p style={{ color: '#d32f2f', marginBottom: '1rem' }}>Error: {error}</p>
                <button 
                    onClick={(e) => {
                        handleRippleClick(e);
                        fetchHomePageData();
                    }}
                    className="btn-emotional btn-secondary hover-bounce"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!data) {
        return <div className={styles.error}>No data available</div>;
    }    return (
        <div className={`${styles.homePage} fade-in-up`}>
            {/* Enhanced Hero Section */}
            <Hero 
                title="Welcome to Skopje"
                subtitle="Discover the heart of Macedonia - where history meets modern life"
                imageUrl="https://placehold.co/1200x400/667eea/ffffff?text=Beautiful+Skopje+Skyline"
                className="animate-slide-in-left"
            />

            <header className={`${styles.header} animate-slide-in-left`} ref={heroAnimation.ref}>
                <h1 className={`${styles.logo} animate-gradient-shift animate-text-reveal`}>
                    This is Skopje
                </h1><nav ref={menuAnimation.ref}>
                    <ul className={`${styles.menu} fade-in-right`}>
                        {data.menuItems.map((item, index) => (
                            <li key={item.id} className={`${styles.menuItem} micro-interaction hover-bounce stagger-${Math.min(index + 1, 6)}`}>
                                {item.url ? (
                                    <Link 
                                        to={item.url}
                                        onClick={(e) => {
                                            handleRippleClick(e);
                                            handleMenuClick(item);
                                        }}
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span 
                                        onClick={(e) => {
                                            handleRippleClick(e);
                                            handleMenuClick(item);
                                        }}
                                    >
                                        {item.label}
                                    </span>
                                )}
                                {item.submenu && item.submenu.length > 0 && (
                                    <ul className={styles.submenu}>
                                        {item.submenu.map(subItem => (
                                            <li key={subItem.id}>
                                                {subItem.url ? (
                                                    <Link 
                                                        to={subItem.url}
                                                        onClick={() => handleMenuClick(subItem)}
                                                    >
                                                        {subItem.label}
                                                    </Link>
                                                ) : (
                                                    <span 
                                                        onClick={() => handleMenuClick(subItem)}
                                                    >
                                                        {subItem.label}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>            <section className={`${styles.hero} scale-in`} ref={parallaxRef}>
                {data.heroCards.map((card, index) => {
                    const backgroundColor = card.background_color || '#3B82F6';
                    const colorScheme = getHeroCardColorScheme(backgroundColor);
                    
                    return (
                        <div
                            key={card.id} 
                            className={`${styles.heroCard} card-emotional micro-interaction hover-lift stagger-${Math.min(index + 1, 6)}`}
                            style={{ 
                                backgroundColor,
                                ...colorScheme
                            }}
                            onClick={(e) => {
                                handleRippleClick(e);
                                handleHeroCardClick(card);
                            }}
                        >
                            <h2 className="animate-text-reveal">{card.title}</h2>
                            {card.subtitle && <p className="fade-in-up">{card.subtitle}</p>}
                        </div>
                    );
                })}
            </section>

            <section className={styles.events}>
                <h2>Weekend tips: {formatDate(new Date().toISOString())} – {formatDate(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString())}</h2>
                <ul className={styles.eventList}>
                    {data.weekendEvents.map((event, index) => (
                        <li 
                            key={event.id} 
                            className={`${styles.eventItem} interactive hover-pulse`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                            onClick={() => handleEventClick(event)}
                        >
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
            </section>            {data.featuredEvents && data.featuredEvents.length > 0 && (
                <section className={styles.featured}>
                    <h2>Featured Events</h2>
                    <div className={styles.featuredGrid}>
                        {data.featuredEvents.slice(0, 6).map((event, index) => (                            <div 
                                key={event.id} 
                                className={`${styles.featuredCard} interactive`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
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
                                )}                                <button 
                                    className={`${styles.moreInfoBtn} hover-heartbeat`}
                                    onClick={() => {
                                        track.interaction('featured_event', 'click', { event_id: event.id, event_name: event.name });
                                        handleEventClick(event);
                                    }}
                                >
                                    More Info ✨
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* New Enhanced Sections */}
            
            {/* What's On Section - Featured Events */}
            {!newDataLoading && featuredEvents.length > 0 && (
                <ContentGrid 
                    title="What's On"
                    viewAllLink="/events"
                    className={`${styles.whatsOnSection} fade-in-up`}
                >
                    {featuredEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </ContentGrid>
            )}

            {/* Discover Our Stories Section - Featured Articles */}
            {!newDataLoading && featuredArticles.length > 0 && (
                <ContentGrid 
                    title="Discover Our Stories"
                    viewAllLink="/articles"
                    className={`${styles.storiesSection} fade-in-up`}
                >
                    {featuredArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </ContentGrid>
            )}

            {/* Loading state for new sections */}
            {newDataLoading && (
                <div className={styles.newSectionsLoading}>
                    <div className="skeleton" style={{ height: '300px', marginBottom: '2rem', borderRadius: '12px' }} />
                    <div className="skeleton" style={{ height: '300px', borderRadius: '12px' }} />
                </div>
            )}
        </div>
    );
};

export default HomePage;