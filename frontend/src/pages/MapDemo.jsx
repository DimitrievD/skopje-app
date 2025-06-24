import React, { useState, useCallback } from 'react';
import MapComponent from '../components/MapComponent';
import './MapDemo.css';

const MapDemo = () => {  const [selectedEvent, setSelectedEvent] = useState(null);
  const [mapCenter, setMapCenter] = useState([41.9973, 21.4280]); // Skopje
  const [mapZoom, setMapZoom] = useState(12);
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Extended sample events for demonstration
  const demoEvents = [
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

  // Get unique categories for filter
  const categories = ['all', ...new Set(demoEvents.map(event => event.category))];

  // Handle marker click
  const handleMarkerClick = useCallback((event, leafletEvent) => {
    console.log('Marker clicked:', event);
    setSelectedEvent(event);
  }, []);

  // Handle cluster click
  const handleClusterClick = useCallback((leafletEvent, cluster) => {
    console.log('Cluster clicked with', cluster.getChildCount(), 'markers');
    // Additional custom behavior can be added here
  }, []);

  // Preset locations for quick navigation
  const presetLocations = [
    { name: 'City Center', lat: 41.9973, lng: 21.4280, zoom: 14 },
    { name: 'Old Town', lat: 41.9967, lng: 21.4247, zoom: 16 },
    { name: 'Vodno Mountain', lat: 42.0045, lng: 21.4123, zoom: 13 },
    { name: 'Matka Canyon', lat: 42.0156, lng: 21.3987, zoom: 15 }
  ];

  const navigateToLocation = (location) => {
    setMapCenter([location.lat, location.lng]);
    setMapZoom(location.zoom);
  };

  return (
    <div className="map-demo-container">
      <div className="map-demo-header">
        <h1>🗺️ YourSkopje Interactive Map</h1>
        <p>Discover amazing places in Skopje with our interactive map featuring smart clustering</p>
      </div>

      <div className="map-demo-content">
        {/* Controls Panel */}
        <div className="map-controls-panel">
          {/* Location Presets */}
          <div className="control-section">
            <h3>📍 Quick Navigation</h3>
            <div className="preset-buttons">
              {presetLocations.map((location, index) => (
                <button
                  key={index}
                  onClick={() => navigateToLocation(location)}
                  className="preset-button"
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="control-section">
            <h3>🏷️ Filter by Category</h3>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="category-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : 
                   category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
            <div className="filter-stats">
              Showing {filteredEvents.length} of {demoEvents.length} locations
            </div>
          </div>

          {/* Map Stats */}
          <div className="control-section">
            <h3>📊 Map Statistics</h3>
            <div className="map-stats">
              <div className="stat-item">
                <span className="stat-label">Total Locations:</span>
                <span className="stat-value">{demoEvents.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Categories:</span>
                <span className="stat-value">{categories.length - 1}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Current Zoom:</span>
                <span className="stat-value">{mapZoom}</span>
              </div>
            </div>
          </div>

          {/* Selected Event Details */}
          {selectedEvent && (
            <div className="control-section selected-event">
              <h3>🎯 Selected Location</h3>
              <div className="event-details">
                <h4>{selectedEvent.title}</h4>
                <p>{selectedEvent.description}</p>
                <div className="event-meta">
                  <div className="meta-item">
                    <span className="meta-label">Category:</span>
                    <span className="meta-value category-badge">
                      {selectedEvent.category}
                    </span>
                  </div>
                  {selectedEvent.rating && (
                    <div className="meta-item">
                      <span className="meta-label">Rating:</span>
                      <span className="meta-value">
                        ⭐ {selectedEvent.rating}/5
                      </span>
                    </div>
                  )}
                  {selectedEvent.visitors && (
                    <div className="meta-item">
                      <span className="meta-label">Monthly Visitors:</span>
                      <span className="meta-value">
                        👥 {selectedEvent.visitors.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => navigateToLocation({
                    lat: selectedEvent.lat,
                    lng: selectedEvent.lng,
                    zoom: 17
                  })}
                  className="navigate-button"
                >
                  🔍 Zoom to Location
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Map Container */}
        <div className="map-container">
          <MapComponent
            events={filteredEvents}
            center={mapCenter}
            zoom={mapZoom}
            height="600px"
            onMarkerClick={handleMarkerClick}
            onClusterClick={handleClusterClick}
          />
        </div>
      </div>

      {/* Category Legend */}
      <div className="category-legend">
        <h4>🏷️ Category Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-icon">🏛️</span>
            <span>Landmark</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🏰</span>
            <span>Historic</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🌲</span>
            <span>Nature</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🎭</span>
            <span>Culture</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🛍️</span>
            <span>Shopping</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">⛪</span>
            <span>Religious</span>
          </div>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="usage-instructions">
        <h3>💡 How to Use</h3>
        <ul>
          <li><strong>Clustering:</strong> Markers are automatically grouped when zoomed out. Click clusters to zoom in.</li>
          <li><strong>Individual Markers:</strong> Click any marker to see detailed information.</li>
          <li><strong>Navigation:</strong> Use preset buttons for quick navigation to popular areas.</li>
          <li><strong>Filtering:</strong> Use the category dropdown to show only specific types of locations.</li>
          <li><strong>Controls:</strong> Use map controls or mouse/touch to pan and zoom.</li>
        </ul>
      </div>
    </div>
  );
};

export default MapDemo;
