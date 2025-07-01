import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const CulturePage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Culture in Skopje</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=Skopje+Culture" 
                        alt="Skopje Culture"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>Experience Vibrant Cultural Scene</h2>
                    <p>
                        Skopje's cultural landscape is as diverse as its history. The city pulses with artistic 
                        energy, from traditional folk performances to contemporary art exhibitions. Experience 
                        the rich tapestry of Macedonian culture through its theaters, galleries, festivals, and 
                        cultural institutions.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>Theaters & Performance</h3>
                        <ul>
                            <li>Macedonian National Theatre</li>
                            <li>Drama Theatre</li>
                            <li>Youth Cultural Centre</li>
                            <li>Opera and Ballet</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Cultural Events</h3>
                        <ul>
                            <li>Skopje Jazz Festival</li>
                            <li>May Opera Evenings</li>
                            <li>Skopje Film Festival</li>
                            <li>Old Town Art Festival</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Art & Music</h3>
                        <ul>
                            <li>Contemporary Art Center</li>
                            <li>Philharmonic Orchestra</li>
                            <li>Folk Dance Ensembles</li>
                            <li>Traditional Music Venues</li>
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

export default CulturePage;
