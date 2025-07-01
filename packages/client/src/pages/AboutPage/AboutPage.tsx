import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const AboutPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>About YourSkopje</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=About+YourSkopje" 
                        alt="About YourSkopje"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>Our Mission</h2>
                    <p>
                        YourSkopje is your gateway to discovering everything this beautiful city has to offer. 
                        We connect locals and visitors with the best events, experiences, and hidden gems 
                        throughout Skopje and North Macedonia.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2>What We Do</h2>
                    <p>
                        Our platform brings together event organizers, local businesses, and community members 
                        to create a vibrant digital ecosystem. Whether you're looking for cultural events, 
                        dining experiences, or tourist attractions, YourSkopje is your comprehensive guide.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>For Visitors</h3>
                        <ul>
                            <li>Discover local events</li>
                            <li>Find restaurants & cafes</li>
                            <li>Explore tourist attractions</li>
                            <li>Connect with locals</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>For Locals</h3>
                        <ul>
                            <li>Stay updated on city events</li>
                            <li>Discover new places</li>
                            <li>Create and share events</li>
                            <li>Build community connections</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>For Businesses</h3>
                        <ul>
                            <li>Promote your events</li>
                            <li>Reach new customers</li>
                            <li>Build brand awareness</li>
                            <li>Community engagement</li>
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

export default AboutPage;
