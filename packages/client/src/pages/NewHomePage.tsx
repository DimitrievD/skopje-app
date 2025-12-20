import React from 'react';
import HeroSlider from '../components/sections/HeroSlider';
import WeekendTipsCarouselWorking from '../components/sections/WeekendTipsCarouselWorking';
import ContentGridSectionWorking from '../components/sections/ContentGridSectionWorking';
import AgendaSectionWorking from '../components/sections/AgendaSectionWorking';
import '../components/NewHomepage.css';

const NewHomePage: React.FC = () => {
  return (
    <div className="new-homepage">
      <main>
        {/* 1. Hero Section: Dynamic Slider */}
        <HeroSlider />

        {/* 2. Highlighted Content */}
        <section className="highlights-section section">
          <div className="container">
            <h2 className="section-title">Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {/* Top Events / Weekend Vibes */}
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Weekend Vibes</h3>
                {/* Reuse WeekendTips containing events */}
                <WeekendTipsCarouselWorking />
              </div>
              {/* Popular Places */}
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Trending Nightlife</h3>
                {/* Reuse ContentGrid for places */}
                <ContentGridSectionWorking
                  title=""
                  type="discover"
                  viewAllLink="/city-life"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Overview Section: Parties vs Culture */}
        <section className="overview-section section bg-white/50">
          <div className="container">
            <h2 className="section-title">Overview</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
              {/* Left: Parties/Events */}
              <div className="party-column">
                <h3 className="text-2xl font-bold mb-4 text-red-600">Upcoming Big Parties</h3>
                <AgendaSectionWorking />
              </div>

              {/* Right: Museum Highlights */}
              <div className="culture-column">
                <h3 className="text-2xl font-bold mb-4 text-yellow-600">Museum Highlights</h3>
                <ContentGridSectionWorking
                  title=""
                  type="recreation"
                  viewAllLink="/culture"
                />
              </div>
            </div>
            <div className="text-center mt-12">
              <a href="/calendar-new" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-blue-700 transition">
                View Full Calendar
              </a>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default NewHomePage;
