import React from 'react';
import VenueRatings from '../../components/VenueRatings';
import { useAuth } from '../../AuthContext';

const VenueRatingsDemoPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Venue Ratings Demo
          </h1>
          <p className="text-gray-600">
            This is a demo of the venue ratings and reviews system.
          </p>
        </div>

        {/* Demo Venue Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Stone Bridge Coffee House
          </h2>
          <p className="text-gray-600 mb-4">
            Cozy coffee shop near the historic Stone Bridge with great views of the Vardar River
          </p>
          <div className="text-sm text-gray-500">
            📍 Goce Delčev 9, Skopje 1000 | ☎️ +389 2 123 4567
          </div>
        </div>

        {/* Venue Ratings Component */}
        <VenueRatings 
          venueId={1} // Using venue ID 1 for demo
          currentUserId={user?.id}
        />
      </div>
    </div>
  );
};

export default VenueRatingsDemoPage;
