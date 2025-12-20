import React from 'react';
import HeroSlider from '../../components/sections/HeroSlider'; // Or a specific SeeDoHero
import Card from '../../components/common/Card';
import AgendaSectionWorking from '../../components/sections/AgendaSectionWorking';

const SeeAndDoPage: React.FC = () => {
  // Mock data for Cultural Institutions
  const culturalInstitutions = [
    { title: 'Skopje Zoo', image: '/images/zoo.jpg', description: 'Fun for the family' },
    { title: 'Museum of Macedonia', image: '/images/museum-macedonia.jpg', description: 'National history' },
    { title: 'MoCA', image: '/images/moca.jpg', description: 'Contemporary Art' },
    { title: 'MNT Theater', image: '/images/mnt.jpg', description: 'National Theater' },
  ];

  const hangoutSpots = [
    {
      title: 'Old Bazaar (Čaršija)',
      description: 'Cobblestone streets, tea shops, and gold.',
      image: '/images/bazaar.jpg',
      subspots: ['Destan Kebab', 'Kurshumli An', 'Gold Street']
    },
    {
      title: 'City Park (Gradski Park)',
      description: 'The green lung of the city.',
      image: '/images/city-park.jpg',
      subspots: ['Shkolka Stage', 'Pond', 'Tennis Courts']
    },
    {
      title: 'Debar Maalo',
      description: 'Bohemian vibes and Kafanas.',
      image: '/images/debar-maalo.jpg',
      subspots: ['Bohemian Street', 'Kafana Idadija', 'Broz Cafe']
    }
  ];

  return (
    <div className="see-and-do-page min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)), url(/images/culture-hero.jpg)' }}>
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">Explore the Culture</h1>
          <p className="text-xl">Discover the soul of Skopje</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">

        {/* Cultural Institutions */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 border-b-4 border-red-500 inline-block">Cultural Institutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {culturalInstitutions.map((item, idx) => (
              <Card key={idx} title={item.title} image={item.image} description={item.description} className="hover:scale-105 transition-transform" />
            ))}
          </div>
        </section>

        {/* Hangout Spots */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 border-b-4 border-yellow-500 inline-block">Hangout Spots</h2>

          <div className="space-y-16">
            {hangoutSpots.map((spot, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center bg-white p-6 rounded-2xl shadow-sm`}>
                <div className="flex-1 w-full h-64 md:h-80">
                  <img src={spot.image} alt={spot.title} className="w-full h-full object-cover rounded-xl shadow-md" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-4">{spot.title}</h3>
                  <p className="text-lg text-gray-600 mb-6">{spot.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {spot.subspots.map((sub, sidx) => (
                      <div key={sidx} className="bg-gray-100 p-3 rounded-lg text-sm font-semibold text-gray-700">
                        📍 {sub}
                      </div>
                    ))}
                  </div>
                  <button className="mt-8 text-blue-600 font-bold hover:underline">Explore {spot.title} →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Feed */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Upcoming Culture Events</h2>
          <AgendaSectionWorking />
        </section>

      </div>
    </div>
  );
};

export default SeeAndDoPage;
