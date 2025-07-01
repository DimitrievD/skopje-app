import React, { useState, useCallback } from 'react';
import LeafletMap from '../components/Map/LeafletMap';
import './MapDemo.css';

interface DemoEvent {
  id: number;
  lat: number;
  lng: number;
  title: string;
  description: string;
  category: string;
  rating: number;
  visitors: number;
}

const MapDemo: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<DemoEvent | null>(null);
  const mapCenter: [number, number] = [41.9973, 21.4280]; // Skopje
  const mapZoom = 12;
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Extended sample events for demonstration
  const demoEvents: DemoEvent[] = [
    // Landmarks
    { id: 1, lat: 41.9973, lng: 21.4280, title: 'Macedonia Square', description: 'Central square of Skopje with the Alexander the Great statue', category: 'landmark', rating: 4.5, visitors: 1200 },
    { id: 2, lat: 41.9956, lng: 21.4314, title: 'Stone Bridge', description: 'Historic Ottoman bridge connecting old and new parts of the city', category: 'landmark', rating: 4.3, visitors: 800 },
    { id: 3, lat: 41.9967, lng: 21.4247, title: 'Old Bazaar', description: 'Traditional Ottoman marketplace with authentic crafts and food', category: 'landmark', rating: 4.4, visitors: 650 },
    
    // Historic sites
    { id: 4, lat: 42.0024, lng: 21.4361, title: 'Kale Fortress', description: 'Medieval fortress offering panoramic views of Skopje', category: 'historic', rating: 4.6, visitors: 450 },
    { id: 5, lat: 41.9945, lng: 21.4356, title: 'Mother Teresa House', description: 'Memorial house of Nobel Prize winner Mother Teresa', category: 'historic', rating: 4.2, visitors: 320 },
    { id: 6, lat: 41.9978, lng: 21.4298, title: 'Archaeological Museum', description: 'Museum showcasing Macedonian archaeological treasures', category: 'historic', rating: 4.1, visitors: 280 },
    
    // Nature spots
    { id: 7, lat: 42.0045, lng: 21.4123, title: 'Millennium Cross', description: 'Large cross on Vodno Mountain with cable car access', category: 'nature', rating: 4.7, visitors: 520 },
    { id: 8, lat: 42.0156, lng: 21.3987, title: 'Matka Canyon', description: 'Beautiful natural canyon with caves and boat trips', category: 'nature', rating: 4.8, visitors: 380 },
    { id: 9, lat: 41.9845, lng: 21.4567, title: 'City Park', description: 'Large urban park perfect for walking and relaxation', category: 'nature', rating: 4.0, visitors: 200 },
    
    // Cultural venues
    { id: 10, lat: 41.9889, lng: 21.4445, title: 'National Theater', description: 'Main theater venue hosting drama and opera performances', category: 'culture', rating: 4.3, visitors: 180 },
    { id: 11, lat: 41.9934, lng: 21.4267, title: 'National Opera', description: 'Historic opera house with classical performances', category: 'culture', rating: 4.4, visitors: 160 },
    { id: 12, lat: 41.9912, lng: 21.4234, title: 'Contemporary Art Museum', description: 'Modern art exhibitions and installations', category: 'culture', rating: 3.9, visitors: 140 },
    
    // Shopping
    { id: 13, lat: 41.9923, lng: 21.4567, title: 'City Mall', description: 'Modern shopping center with international brands', category: 'shopping', rating: 4.1, visitors: 890 },
    { id: 14, lat: 41.9901, lng: 21.4189, title: 'GTC Shopping Center', description: 'Large mall with restaurants and entertainment', category: 'shopping', rating: 4.0, visitors: 720 },
    
    // Religious sites
    { id: 15, lat: 41.9934, lng: 21.4312, title: 'St. Clement Church', description: 'Beautiful Orthodox church with stunning frescoes', category: 'religious', rating: 4.5, visitors: 250 },
    { id: 16, lat: 41.9945, lng: 21.4289, title: 'Mustafa Pasha Mosque', description: 'Historic Ottoman mosque in the old bazaar', category: 'religious', rating: 4.3, visitors: 180 },
    
    // Additional spots for clustering demo
    { id: 17, lat: 41.9988, lng: 21.4301, title: 'Government Building', description: 'Neoclassical government building', category: 'landmark', rating: 3.8, visitors: 100 },
    { id: 18, lat: 41.9961, lng: 21.4287, title: 'National Bank', description: 'Historic national bank building', category: 'landmark', rating: 3.7, visitors: 90 },
    { id: 19, lat: 41.9952, lng: 21.4278, title: 'City Museum', description: 'Local history and cultural artifacts', category: 'culture', rating: 4.0, visitors: 120 },
    { id: 20, lat: 41.9969, lng: 21.4292, title: 'Philharmonic Hall', description: 'Concert hall for classical music', category: 'culture', rating: 4.2, visitors: 110 }
  ];

  // Filter events based on category
  const filteredEvents = categoryFilter === 'all' 
    ? demoEvents 
    : demoEvents.filter(event => event.category === categoryFilter);

  const handleMarkerClick = useCallback((eventData: DemoEvent) => {
    setSelectedEvent(eventData);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedEvent(null);
  }, []);

  const categories = [
    { value: 'all', label: 'All Categories', count: demoEvents.length },
    { value: 'landmark', label: 'Landmarks', count: demoEvents.filter(e => e.category === 'landmark').length },
    { value: 'historic', label: 'Historic Sites', count: demoEvents.filter(e => e.category === 'historic').length },
    { value: 'nature', label: 'Nature', count: demoEvents.filter(e => e.category === 'nature').length },
    { value: 'culture', label: 'Culture', count: demoEvents.filter(e => e.category === 'culture').length },
    { value: 'shopping', label: 'Shopping', count: demoEvents.filter(e => e.category === 'shopping').length },
    { value: 'religious', label: 'Religious', count: demoEvents.filter(e => e.category === 'religious').length }
  ];

  return (
    <div className="map-demo-container">
      <div className="map-demo-header">
        <h1>Interactive Map of Skopje</h1>
        <p>Explore the best attractions, landmarks, and points of interest in Skopje</p>
      </div>

      <div className="map-controls">
        <div className="filter-section">
          <h3>Filter by Category</h3>
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.value}
                className={`filter-btn ${categoryFilter === category.value ? 'active' : ''}`}
                onClick={() => setCategoryFilter(category.value)}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="map-container">
        <LeafletMap
          center={mapCenter}
          zoom={mapZoom}
          markers={filteredEvents.map(event => ({
            id: event.id,
            position: [event.lat, event.lng],
            title: event.title,
            description: `${event.description} (${event.rating}⭐, ${event.visitors} visitors)`,
            onClick: () => handleMarkerClick(event)
          }))}
          height="100%"
        />
      </div>

      {selectedEvent && (
        <div className="event-modal-overlay" onClick={handleCloseModal}>
          <div className="event-modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseModal}>×</button>
            <div className="event-content">
              <h2>{selectedEvent.title}</h2>
              <p className="event-description">{selectedEvent.description}</p>
              <div className="event-details">
                <div className="detail-item">
                  <span className="label">Category:</span>
                  <span className="value">{selectedEvent.category}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Rating:</span>
                  <span className="value">
                    {'★'.repeat(Math.floor(selectedEvent.rating))} {selectedEvent.rating}/5
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Daily Visitors:</span>
                  <span className="value">{selectedEvent.visitors}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="map-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Locations</h3>
            <p>{filteredEvents.length}</p>
          </div>
          <div className="stat-card">
            <h3>Categories</h3>
            <p>{categories.length - 1}</p>
          </div>
          <div className="stat-card">
            <h3>Average Rating</h3>
            <p>{(demoEvents.reduce((acc, event) => acc + event.rating, 0) / demoEvents.length).toFixed(1)}</p>
          </div>
          <div className="stat-card">
            <h3>Total Daily Visitors</h3>
            <p>{demoEvents.reduce((acc, event) => acc + event.visitors, 0).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="map-info">
        <h3>About This Map</h3>
        <p>
          This interactive map demonstrates various features including:
        </p>
        <ul>
          <li>Category-based filtering</li>
          <li>Marker clustering for better performance</li>
          <li>Detailed information popups</li>
          <li>Responsive design for all devices</li>
          <li>Real-time statistics</li>
        </ul>
      </div>
    </div>
  );
};

export default MapDemo;
