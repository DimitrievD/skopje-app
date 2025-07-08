import React from 'react';
import HeroSectionWorking from '../components/sections/HeroSectionWorking';
import WeekendTipsCarouselWorking from '../components/sections/WeekendTipsCarouselWorking';
import ContentGridSectionWorking from '../components/sections/ContentGridSectionWorking';
import AgendaSectionWorking from '../components/sections/AgendaSectionWorking';
import '../components/NewHomepage.css';

const NewHomePage: React.FC = () => {
  return (
    <div className="new-homepage">
      <main>
        {/* Hero Section */}
        <HeroSectionWorking />

        {/* Weekend Tips Carousel */}
        <WeekendTipsCarouselWorking />

        {/* What would you like to do? Section */}
        <ContentGridSectionWorking
          title="What would you like to do?"
          type="discover"
          viewAllLink="/discover"
        />

        {/* Recreation Section */}
        <ContentGridSectionWorking
          title="Recreation & Fun"
          type="recreation"
          viewAllLink="/recreation"
        />        
        
        {/* Agenda & Tips Section */}
        <AgendaSectionWorking />
      </main>
    </div>
  );
};

export default NewHomePage;
