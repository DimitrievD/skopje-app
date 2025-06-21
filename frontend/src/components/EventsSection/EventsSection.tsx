// src/components/EventsSection/EventsSection.tsx
import React from 'react';
import styles from './EventsSection.module.css';

const EventsSection: React.FC = () => {
    return (
        <section className={styles.eventsSection}>
            <h2 className={styles.sectionTitle}>Events</h2>
            <div className={styles.eventCard}>
                <div className={styles.eventImageContainer}>
                    <img src="https://placehold.co/600x400/222831/FECD1A?text=Skopje%0ABeer+Fest" alt="Skopje Beer Fest" className={styles.eventImage} />
                    <div className={styles.eventNavArrows}>
                        <div className={`${styles.arrow} ${styles.up}`}></div>
                        <div className={`${styles.arrow} ${styles.down}`}></div>
                    </div>
                </div>
                <div className={styles.eventInfo}>
                    <h3 className={styles.eventTitle}>PivoLand</h3>
                    <p className={styles.eventDescription}>
                        Pivoland is Skopje's biggest beer and music festival, bringing together over 150,000 visitors each year for a celebration of live music, craft beer, and local culture. The event features more than 50 performers...
                    </p>
                    <p className={styles.eventDate}>
                        <span>Date:</span> 12 September 2025
                    </p>
                </div>
            </div>
        </section>
    );
};

export default EventsSection;