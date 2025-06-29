import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const TourismPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Tourism in Skopje</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=Skopje+Tourism" 
                        alt="Skopje Tourism"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>Discover Skopje's Rich History</h2>
                    <p>
                        Skopje, the capital and largest city of North Macedonia, is a treasure trove of history 
                        spanning over two millennia. From ancient Roman ruins to Ottoman architecture and modern 
                        developments, the city offers a unique blend of old and new.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>Historical Sites</h3>
                        <ul>
                            <li>Skopje Fortress (Kale)</li>
                            <li>Stone Bridge</li>
                            <li>Old Bazaar</li>
                            <li>Macedonia Square</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Museums & Galleries</h3>
                        <ul>
                            <li>Archaeological Museum</li>
                            <li>Museum of Contemporary Art</li>
                            <li>National Gallery</li>
                            <li>Museum of the City of Skopje</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Religious Sites</h3>
                        <ul>
                            <li>Church of St. Clement of Ohrid</li>
                            <li>Mustafa Pasha Mosque</li>
                            <li>Church of St. Panteleimon</li>
                            <li>Yahya Pasha Mosque</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.backButton}>
                    <Link to="/" className={styles.button}>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TourismPage;
