import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import WeekendTipsCarousel from '../components/sections/WeekendTipsCarousel';
import ContentGridSection from '../components/sections/ContentGridSection';
import AgendaSection from '../components/sections/AgendaSection';
import '../components/NewHomepage.css';

const NewHomePage: React.FC = () => {
  return (
    <div className="new-homepage">
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Weekend Tips Carousel */}
        <WeekendTipsCarousel />

        {/* What would you like to do? Section */}
        <ContentGridSection
          title="What would you like to do?"
          type="discover"
          viewAllLink="/discover"
        />

        {/* Recreation Section */}
        <ContentGridSection
          title="Recreation & Fun"
          type="recreation"
          viewAllLink="/recreation"
        />        {/* Agenda & Tips Section */}
        <AgendaSection />
      </main>
    </div>
  );
};

export default NewHomePage;
