import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../InfoPage.module.css';

const ContactPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Contact Us</h1>
                
                <div className={styles.hero}>
                    <img 
                        src="https://placehold.co/800x400/222831/FECD1A?text=Contact+Us" 
                        alt="Contact Us"
                        className={styles.heroImage}
                    />
                </div>

                <div className={styles.section}>
                    <h2>Get in Touch</h2>
                    <p>
                        We'd love to hear from you! Whether you have questions, feedback, or want to 
                        collaborate with us, don't hesitate to reach out.
                    </p>
                </div>

                <div className={styles.gridSection}>
                    <div className={styles.card}>
                        <h3>General Information</h3>
                        <ul>
                            <li>Email: info@yourskopje.mk</li>
                            <li>Phone: +389 2 XXX XXXX</li>
                            <li>Address: Skopje, North Macedonia</li>
                            <li>Working Hours: Mon-Fri 9AM-6PM</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>For Event Organizers</h3>
                        <ul>
                            <li>Email: events@yourskopje.mk</li>
                            <li>Partnership Inquiries</li>
                            <li>Event Promotion</li>
                            <li>Business Collaboration</li>
                        </ul>
                    </div>
                    
                    <div className={styles.card}>
                        <h3>Technical Support</h3>
                        <ul>
                            <li>Email: support@yourskopje.mk</li>
                            <li>Account Issues</li>
                            <li>Bug Reports</li>
                            <li>Feature Requests</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2>Social Media</h2>
                    <p>
                        Follow us on social media for the latest updates, events, and news about Skopje:
                    </p>                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <span style={{ margin: '0 1rem', color: 'var(--color-red)', cursor: 'pointer' }}>Facebook</span>
                        <span style={{ margin: '0 1rem', color: 'var(--color-red)', cursor: 'pointer' }}>Instagram</span>
                        <span style={{ margin: '0 1rem', color: 'var(--color-red)', cursor: 'pointer' }}>Twitter</span>
                        <span style={{ margin: '0 1rem', color: 'var(--color-red)', cursor: 'pointer' }}>LinkedIn</span>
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

export default ContactPage;
