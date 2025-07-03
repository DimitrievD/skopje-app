import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Item } from '../../types/seeAndDo';
import { seeAndDoApi } from '../../services/seeAndDoApi';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ItemCard from '../../components/ItemCard/ItemCard';
// @ts-ignore
import MapComponent from '../../components/MapComponent';
import styles from './ItemDetailPage.module.css';

const ItemDetailPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [item, setItem] = useState<Item | null>(null);
    const [relatedItems, setRelatedItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItem = async () => {
            if (!slug) {
                setError('Item not found');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                
                const response = await seeAndDoApi.getItemBySlug(slug);
                
                // Check if response and item exist before accessing properties
                if (!response || !response.item) {
                    setError('Item not found');
                    return;
                }
                
                setItem(response.item);
                setRelatedItems(response.relatedItems || []);
                
                // Update page title
                document.title = `${response.item.title} | YourSkopje - See & Do`;
                
            } catch (err) {
                console.error('Error fetching item:', err);
                setError('Failed to load item details. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [slug]);

    const formatPrice = (price?: number, currency?: string) => {
        if (!price || price === 0) return 'Free';
        return `${price} ${currency || 'MKD'}`;
    };

    const formatRating = (rating?: number, reviewCount?: number) => {
        if (!rating) return null;
        return (
            <div className={styles.rating}>
                <div className={styles.stars}>
                    {'★'.repeat(Math.floor(rating))}
                    {'☆'.repeat(5 - Math.floor(rating))}
                </div>
                <span className={styles.ratingText}>
                    {rating.toFixed(1)} / 5
                    {reviewCount && reviewCount > 0 && (
                        <span className={styles.reviewCount}>({reviewCount} reviews)</span>
                    )}
                </span>
            </div>
        );
    };

    const formatOpeningHours = (hours: any) => {
        if (!hours || typeof hours !== 'object') return null;
        
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        
        return (
            <div className={styles.openingHours}>
                <h4>Opening Hours</h4>
                <div className={styles.hoursGrid}>
                    {days.map((day, index) => (
                        <div key={day} className={styles.hourRow}>
                            <span className={styles.dayLabel}>{dayLabels[index]}</span>
                            <span className={styles.hourValue}>
                                {hours[day] || 'Closed'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.loadingContainer}>
                    <LoadingSpinner size="large" message="Loading item details..." />
                </div>
            </div>
        );
    }

    if (error || !item) {
        return (
            <div className={styles.container}>
                <div className={styles.errorContainer}>
                    <h2>Oops! Something went wrong</h2>
                    <p>{error || 'Item not found'}</p>
                    <div className={styles.errorActions}>
                        <button 
                            onClick={() => navigate('/see-and-do')}
                            className={styles.button}
                        >
                            Back to See & Do
                        </button>
                        <button 
                            onClick={() => window.location.reload()}
                            className={`${styles.button} ${styles.secondary}`}
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }    const hasLocation = item.latitude && item.longitude;
    const mapEvents = hasLocation ? [{
        id: item.id,
        lat: item.latitude!,
        lng: item.longitude!,
        title: item.title,
        description: item.description,
        category: item.category_name || 'attraction'
    }] : [];

    return (
        <div className={styles.container}>
            {/* Breadcrumb Navigation */}
            <nav className={styles.breadcrumb}>
                <Link to="/" className={styles.breadcrumbLink}>Home</Link>
                <span className={styles.breadcrumbSeparator}>›</span>
                <Link to="/see-and-do" className={styles.breadcrumbLink}>See & Do</Link>
                <span className={styles.breadcrumbSeparator}>›</span>
                <span className={styles.breadcrumbCurrent}>{item.title}</span>
            </nav>

            {/* Hero Section */}
            <div className={styles.hero}>
                <div className={styles.heroImage}>
                    <img
                        src={item.main_image_url || `https://placehold.co/800x400/667eea/ffffff?text=${encodeURIComponent(item.title)}`}
                        alt={item.title}
                        className={styles.image}
                    />
                    {item.is_featured && (
                        <div className={styles.featuredBadge}>
                            ⭐ Featured
                        </div>
                    )}
                </div>
                
                <div className={styles.heroContent}>
                    <div className={styles.heroHeader}>
                        <h1 className={styles.title}>{item.title}</h1>
                        {item.category_name && (
                            <span className={styles.category}>{item.category_name}</span>
                        )}
                    </div>
                    
                    {item.location && (
                        <div className={styles.location}>
                            📍 {item.location}
                        </div>
                    )}
                    
                    <div className={styles.heroMeta}>
                        {formatRating(item.rating, item.review_count)}
                        <div className={styles.price}>
                            {formatPrice(item.price, item.currency)}
                        </div>
                    </div>

                    {item.tags && item.tags.length > 0 && (
                        <div className={styles.tags}>
                            {item.tags.map(tag => (
                                <span key={tag.id} className={styles.tag}>
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.content}>
                <div className={styles.mainContent}>
                    {/* Description */}
                    <section className={styles.section}>
                        <h2>About</h2>
                        <p className={styles.description}>{item.description}</p>
                    </section>

                    {/* Additional Images */}
                    {item.images && item.images.length > 0 && (
                        <section className={styles.section}>
                            <h2>Gallery</h2>
                            <div className={styles.gallery}>
                                {item.images.map(image => (
                                    <img
                                        key={image.id}
                                        src={image.image_url}
                                        alt={image.alt_text || item.title}
                                        className={styles.galleryImage}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Map Section */}
                    {hasLocation && (
                        <section className={styles.section}>
                            <h2>Location</h2>
                            <div className={styles.mapContainer}>                                {/* @ts-ignore */}
                                <MapComponent
                                    events={mapEvents as any}
                                    center={[item.latitude!, item.longitude!] as any}
                                    zoom={15}
                                    height="400px"
                                />
                            </div>
                            {item.address && (
                                <p className={styles.address}>
                                    📍 {item.address}
                                </p>
                            )}
                        </section>
                    )}
                </div>

                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    {/* Contact Information */}
                    <div className={styles.card}>
                        <h3>Information</h3>
                        <div className={styles.contactInfo}>
                            {item.phone && (
                                <div className={styles.contactItem}>
                                    <span className={styles.contactLabel}>📞 Phone:</span>
                                    <a href={`tel:${item.phone}`} className={styles.contactValue}>
                                        {item.phone}
                                    </a>
                                </div>
                            )}
                            {item.email && (
                                <div className={styles.contactItem}>
                                    <span className={styles.contactLabel}>✉️ Email:</span>
                                    <a href={`mailto:${item.email}`} className={styles.contactValue}>
                                        {item.email}
                                    </a>
                                </div>
                            )}
                            {item.website_url && (
                                <div className={styles.contactItem}>
                                    <span className={styles.contactLabel}>🌐 Website:</span>
                                    <a 
                                        href={item.website_url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className={styles.contactValue}
                                    >
                                        Visit Website
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Opening Hours */}
                    {item.opening_hours && formatOpeningHours(item.opening_hours)}

                    {/* Actions */}
                    <div className={styles.card}>
                        <h3>Actions</h3>
                        <div className={styles.actions}>
                            {item.website_url && (
                                <a
                                    href={item.website_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.actionButton}
                                >
                                    Visit Website
                                </a>
                            )}
                            {hasLocation && (
                                <a
                                    href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.actionButton} ${styles.secondary}`}
                                >
                                    Get Directions
                                </a>
                            )}
                            <button
                                onClick={() => navigator.share?.({
                                    title: item.title,
                                    text: item.description,
                                    url: window.location.href
                                }).catch(() => {
                                    // Fallback: copy to clipboard
                                    navigator.clipboard?.writeText(window.location.href);
                                })}
                                className={`${styles.actionButton} ${styles.secondary}`}
                            >
                                Share
                            </button>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Related Items */}
            {relatedItems.length > 0 && (
                <section className={styles.relatedSection}>
                    <h2>You might also like</h2>
                    <div className={styles.relatedGrid}>
                        {relatedItems.map((relatedItem, index) => (
                            <ItemCard 
                                key={relatedItem.id} 
                                item={relatedItem}
                                animationDelay={index * 0.1}
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ItemDetailPage;
