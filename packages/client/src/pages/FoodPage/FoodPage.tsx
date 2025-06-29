import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const FoodPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Food & Cuisine in Skopje</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=Skopje+Food" 
                        alt="Skopje Food"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>Taste Authentic Macedonian Cuisine</h2>
                    <p>
                        Skopje's culinary scene is a delightful fusion of Balkan, Mediterranean, and Ottoman 
                        influences. From traditional tavernas serving age-old recipes to modern restaurants 
                        offering innovative takes on local cuisine, the city is a food lover's paradise.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>Traditional Dishes</h3>
                        <ul>
                            <li>Tavče Gravče (Bean stew)</li>
                            <li>Ajvar (Pepper spread)</li>
                            <li>Kebapi (Grilled meat)</li>
                            <li>Shopska Salata</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Popular Restaurants</h3>
                        <ul>
                            <li>Traditional Mahala</li>
                            <li>Pelister Restaurant</li>
                            <li>Amigos Cantina</li>
                            <li>Dukat Restaurant</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Local Markets</h3>
                        <ul>
                            <li>Old Bazaar Market</li>
                            <li>Bit Pazar</li>
                            <li>Green Market</li>
                            <li>Farmer's Markets</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2>Dining Experiences</h2>
                    <p>
                        Whether you're looking for a quick bite from a street vendor, a cozy family-run 
                        restaurant, or an upscale dining experience, Skopje offers something for every 
                        palate and budget. Don't miss trying the local wines and traditional rakija!
                    </p>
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

export default FoodPage;
