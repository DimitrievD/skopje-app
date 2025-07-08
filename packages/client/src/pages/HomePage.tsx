import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatTimeToHHMM } from '../utils/timeUtils';
import { formatPrice } from '../utils/renderHelpers';
//import '../components/HomePage.css';
import styles from './HomePage.module.css';

import { getHeroCardColorScheme } from '../utils/colorUtils';
import { trackInteraction, trackEventAction } from '../services/trackingService';
import useTracking from '../hooks/useTracking';
import { useAnimation, useParallax } from '../hooks/useAnimations';
import { homepageApi, Event as FeaturedEvent, Article as FeaturedArticle } from '../services/homepageApi';

// Import new components
import Hero from '../components/ui/Hero';

// Import new UX components
import { LoadingPage } from '../components/ui/Loading';
import { ErrorPage } from '../components/ui/ErrorDisplay';
import { useNotifications } from '../components/notifications/NotificationSystem';

// Import authentication and role-based components
import { useAuth } from '../AuthContext';
import RoleBasedNavigation from '../components/RoleBasedNavigation/RoleBasedNavigation';
import AdminStatsWidget from '../components/AdminStatsWidget/AdminStatsWidget';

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
    title: string;
    description: string; // Make sure this is included
    start_date: string;
    end_date: string; // Add this field
    price?: number;
    currency?: string;
    location?: {
        name: string;
    };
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
    const parallaxRef = useParallax(0.3);
    const [data, setData] = useState<HomePageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // New state for enhanced homepage features
    const [featuredEvents, setFeaturedEvents] = useState<FeaturedEvent[]>([]);
    const [featuredArticles, setFeaturedArticles] = useState<FeaturedArticle[]>([]);
    const [newDataLoading, setNewDataLoading] = useState(true);

    const navigate = useNavigate();
    const { addNotification } = useNotifications();

    // Authentication state
    const { user } = useAuth();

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
    }; useEffect(() => {
        const fetchHomePageData = async () => {
            try {
                const homePageData = await homepageApi.getHomepageData();
                setData(homePageData);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : 'Failed to load homepage data';
                setError(errorMessage);
                addNotification('error', errorMessage);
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
                addNotification('warning', 'Some content may not be available right now');
            } finally {
                setNewDataLoading(false);
            }
        };

        const initializeHomePage = async () => {
            await fetchHomePageData();
            await fetchNewHomePageData();
        };

        initializeHomePage();
    }, [addNotification]);

    // Helper function to safely render location
    const safeRenderLocation = (location: unknown): string => {
    // Guard against null or undefined input
    if (!location) return 'Location TBA';

    // Case 1: The location is already a simple string
    if (typeof location === 'string') return location;

    // Case 2: The location is an object
    if (typeof location === 'object' && location !== null) {
        // Check for the new nested structure: location.name.name
        // This is the most specific check, so it should come first.
        if ('name' in location && 
            typeof (location as any).name === 'object' && 
            (location as any).name !== null && 
            'name' in (location as any).name &&
            typeof (location as any).name.name === 'string') 
        {
            return (location as any).name.name;
        }

        // Fallback for the old structure: location.name
        if ('name' in location && typeof (location as any).name === 'string') {
            return (location as any).name;
        }
    }

    // Fallback if no valid name can be extracted
    return 'Location TBA';
};

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short'
        });
    }; const handleHeroCardClick = (card: HeroCard) => {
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
    }; const handleEventClick = (event: Event) => {
        // Track event interaction
        trackEventAction('view_details', event.id, event.title);
        navigate(`/event/${event.id}`);
    };

    const handleMenuClick = (menuItem: MenuItem) => {
        // Track menu interaction
        trackInteraction('main_menu', 'click', {
            menu_id: menuItem.id,
            menu_label: menuItem.label,
            has_submenu: !!menuItem.submenu?.length
        });
    }; if (loading) {
        return <LoadingPage message="Loading homepage..." />;
    }

    if (error) {
        return (
            <ErrorPage
                message={error}
                onRetry={() => window.location.reload()}
                showRetry={true}
            />
        );
    }

    if (!data) {
        return <div className={styles.error}>No data available</div>;
    } return (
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

            {/* Role-based Navigation and Admin Stats - Only show to authenticated users */}
            {user && (
                <>
                    {/* Admin Statistics Widget */}
                    <AdminStatsWidget />

                    {/* Role-based Quick Actions */}
                    <RoleBasedNavigation />
                </>
            )}

            {/* Weekend Events Section */}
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
                                <h3>{event.title}</h3>
                                <span className={styles.eventPrice}>
                                    {formatPrice(event.price, event.currency)}
                                </span>
                                {event.location && (
                                    <span className={styles.eventLocation}>
                                        @ {safeRenderLocation(event.location)}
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
                    <div className={styles.featuredGrid}>
                        {data.featuredEvents.slice(0, 6).map((event, index) => (
                            <div
                                key={event.id}
                                className={`${styles.featuredCard} interactive`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <h3>{event.title}</h3>
                                <p className={styles.featuredDate}>
                                    {formatDate(event.start_date)} - {formatDate(event.end_date)}
                                </p>
                                <p className={styles.featuredDescription}>
                                    {event.description}
                                </p>
                                <p className={styles.featuredPrice}>
                                    {formatPrice(event.price, event.currency)}
                                </p>
                                {event.location && (
                                    <p className={styles.featuredLocation}>
                                        {safeRenderLocation(event.location)}
                                    </p>
                                )}
                                <button
                                    className={`${styles.moreInfoBtn} hover-heartbeat`}
                                    onClick={() => {
                                        track.interaction('featured_event', 'click', { event_id: event.id, event_name: event.title });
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

            {/* Happening This Week Section */}
            {!newDataLoading && featuredEvents.length > 0 && (
                <section className={`${styles.happeningSection} fade-in-up`}>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Happening This Week</h2>
                        <Link to="/calendar" className="text-blue-600 hover:text-blue-700 font-medium">
                            View All Events →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredEvents.slice(0, 3).map((event, index) => (
                            <div
                                key={event.id}
                                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {event.imageUrl && (
                                    <img
                                        src={event.imageUrl}
                                        alt={event.title}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                                    {event.startDatetime && (
                                        <p className="text-sm text-blue-600 font-medium">
                                            {formatDate(event.startDatetime)}
                                        </p>
                                    )}
                                    {event.location && (
                                        <p className="text-sm text-gray-500 mt-1">📍 @ {safeRenderLocation(event.location.name)}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Discover Our Stories Section - Featured Articles */}
            {!newDataLoading && featuredArticles.length > 0 && (
                <section className={`${styles.storiesSection} fade-in-up`}>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Discover Our Stories</h2>
                        <Link to="/articles" className="text-blue-600 hover:text-blue-700 font-medium">
                            Read More Stories →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredArticles.map((article, index) => (
                            <div
                                key={article.id}
                                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {article.imageUrl && (
                                    <img
                                        src={article.imageUrl}
                                        alt={article.title}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-2">{article.title}</h3>
                                    <p className="text-sm text-gray-600 mb-3">{article.excerpt}</p>
                                    <div className="flex justify-between items-center text-sm text-gray-500">
                                        <span>Featured Article</span>
                                        <span>Recently Published</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Loading state for new sections */}
            {newDataLoading && (
                <div className={styles.newSectionsLoading}>
                    <div className="animate-pulse bg-gray-300 rounded-lg mb-8" style={{ height: '300px' }} />
                    <div className="animate-pulse bg-gray-300 rounded-lg" style={{ height: '300px' }} />
                </div>
            )}
        </div>
    );
};

export default HomePage;