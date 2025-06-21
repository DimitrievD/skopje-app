import React from 'react';
import EventsSection from '../components/EventsSection/EventsSection';
import Sidebar from '../components/Sidebar/Sidebar';
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
    return (
        <main className={styles.homePage}>
            <EventsSection />
            <Sidebar />
        </main>
    );
};

export default HomePage;