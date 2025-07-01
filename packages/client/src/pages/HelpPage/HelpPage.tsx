import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const HelpPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Help & Support</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=Help+Support" 
                        alt="Help & Support"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>How Can We Help You?</h2>
                    <p>
                        Find answers to common questions and learn how to make the most of YourSkopje platform.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>Getting Started</h3>
                        <ul>
                            <li>How to create an account</li>
                            <li>Setting up your profile</li>
                            <li>Navigating the platform</li>
                            <li>Finding events</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>For Event Creators</h3>
                        <ul>
                            <li>How to create an event</li>
                            <li>Managing your events</li>
                            <li>Event promotion tips</li>
                            <li>Understanding analytics</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Account & Settings</h3>
                        <ul>
                            <li>Updating your information</li>
                            <li>Privacy settings</li>
                            <li>Notification preferences</li>
                            <li>Deleting your account</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2>Still Need Help?</h2>
                    <p>
                        If you can't find what you're looking for, please don't hesitate to contact our 
                        support team at <strong>support@yourskopje.mk</strong> or visit our contact page.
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

export default HelpPage;
