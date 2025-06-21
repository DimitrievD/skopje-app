import React from 'react';
import EventsSection from '../components/EventsSection/EventsSection';
import Sidebar from '../components/Sidebar/Sidebar';

const HomePage: React.FC = () => {
    return (
        <main style={{ display: 'flex', backgroundColor: 'var(--color-yellow)', flex: '1' }}>
            <EventsSection />
            <Sidebar />
        </main>
    );
};

export default HomePage;