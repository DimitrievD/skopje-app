import React from 'react';
import { Link } from 'react-router-dom';
import { useMyEvents, useEventMutations } from '../../hooks/useEvents';
import { useAuth } from '../../AuthContext';
import styles from './MyEventsPage.module.css';

const MyEventsPage: React.FC = () => {
    const { user } = useAuth();
    const { events, loading, error, refetch } = useMyEvents();
    const { deleteEvent, loading: deleting } = useEventMutations();    const handleDeleteEvent = async (id: number, name: string) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            try {
                await deleteEvent(id);
                refetch(); // Refresh the events list
            } catch (err) {
                // Error handled by hook
            }
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Date TBA';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (error) {
            return dateString;
        }
    };

    if (!user) {
        return (
            <div className={styles.container}>
                <div className={styles.message}>
                    <h2>Please log in to view your events</h2>
                    <Link to="/login" className={styles.loginLink}>Go to Login</Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.message}>
                    <h2>Loading your events...</h2>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.errorMessage}>
                    <h2>Error loading events</h2>
                    <p>{error}</p>
                    <button onClick={refetch} className={styles.retryButton}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>My Events</h1>
                {user.role === 'creator' && (
                    <Link to="/create-event" className={styles.createButton}>
                        Create New Event
                    </Link>
                )}
            </div>            {(!events || events.length === 0) ? (
                <div className={styles.emptyState}>
                    <h3>No events yet</h3>
                    <p>You haven't created any events yet.</p>
                    {user.role === 'creator' && (
                        <Link to="/create-event" className={styles.createButton}>
                            Create Your First Event
                        </Link>
                    )}
                </div>
            ) : (
                <div className={styles.eventsGrid}>
                    {(events || []).map((event) => (
                        <div key={event.id} className={styles.eventCard}>
                            <div className={styles.eventImage}>
                                <img 
                                    src={`https://placehold.co/300x200/222831/FECD1A?text=${encodeURIComponent(event.title)}`}
                                    alt={event.title}
                                />
                            </div>
                            <div className={styles.eventContent}>
                                <h3 className={styles.eventTitle}>{event.title}</h3>                                <p className={styles.eventDescription}>
                                    {event.description || 'No description provided'}
                                </p>
                                <p className={styles.eventDate}>
                                    <strong>Date:</strong> {formatDate(event.start_date)}
                                </p>
                                <div className={styles.eventActions}>
                                    <button 
                                        className={styles.editButton}
                                        onClick={() => {/* TODO: Add edit functionality */}}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className={styles.deleteButton}
                                        onClick={() => handleDeleteEvent(event.id, event.title)}
                                        disabled={deleting}
                                    >
                                        {deleting ? 'Deleting...' : 'Delete'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyEventsPage;
