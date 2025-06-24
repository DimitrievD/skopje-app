import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';

// Fix for default markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapComponent = ({ 
  events = [], 
  center = [41.9973, 21.4280], // Skopje coordinates
  zoom = 12,
  height = '500px',
  onMarkerClick,
  onClusterClick 
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const clusterGroupRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  // Sample event data for demonstration
  const sampleEvents = [
    { id: 1, lat: 41.9973, lng: 21.4280, title: 'Macedonia Square', description: 'Central square of Skopje', category: 'landmark' },
    { id: 2, lat: 42.0024, lng: 21.4361, title: 'Kale Fortress', description: 'Historic fortress overlooking the city', category: 'historic' },
    { id: 3, lat: 41.9956, lng: 21.4314, title: 'Stone Bridge', description: 'Iconic Ottoman bridge', category: 'landmark' },
    { id: 4, lat: 41.9967, lng: 21.4247, title: 'Old Bazaar', description: 'Traditional marketplace', category: 'shopping' },
    { id: 5, lat: 42.0045, lng: 21.4123, title: 'Millennium Cross', description: 'Large cross on Vodno Mountain', category: 'religious' },
    { id: 6, lat: 41.9923, lng: 21.4567, title: 'City Mall', description: 'Modern shopping center', category: 'shopping' },
    { id: 7, lat: 42.0156, lng: 21.3987, title: 'Matka Canyon', description: 'Beautiful natural canyon', category: 'nature' },
    { id: 8, lat: 41.9889, lng: 21.4445, title: 'National Theater', description: 'Main theater venue', category: 'culture' },
    { id: 9, lat: 42.0034, lng: 21.4198, title: 'Archaeological Museum', description: 'Museum of Macedonian history', category: 'culture' },
    { id: 10, lat: 41.9945, lng: 21.4356, title: 'Mother Teresa House', description: 'Memorial house of Mother Teresa', category: 'historic' }
  ];

  const dataToUse = events.length > 0 ? events : sampleEvents;

  // Custom cluster icon creation function
  const createClusterIcon = (cluster) => {
    const count = cluster.getChildCount();
    let size = 'small';
    let className = 'marker-cluster-small';

    if (count < 10) {
      size = 'small';
      className = 'marker-cluster-small';
    } else if (count < 100) {
      size = 'medium';
      className = 'marker-cluster-medium';
    } else {
      size = 'large';
      className = 'marker-cluster-large';
    }

    return new L.DivIcon({
      html: `<div><span>${count}</span></div>`,
      className: `marker-cluster ${className}`,
      iconSize: new L.Point(40, 40)
    });
  };

  // Get category-specific marker icon
  const getCategoryIcon = (category) => {
    const iconColors = {
      landmark: '#e74c3c',
      historic: '#8e44ad',
      shopping: '#3498db',
      nature: '#27ae60',
      culture: '#f39c12',
      religious: '#95a5a6',
      default: '#34495e'
    };

    const color = iconColors[category] || iconColors.default;

    return new L.DivIcon({
      html: `
        <div style="
          background-color: ${color};
          width: 25px;
          height: 25px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 5px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
        ">
          ${category === 'landmark' ? '🏛️' : 
            category === 'historic' ? '🏰' :
            category === 'shopping' ? '🛍️' :
            category === 'nature' ? '🌲' :
            category === 'culture' ? '🎭' :
            category === 'religious' ? '⛪' : '📍'}
        </div>
      `,
      className: 'custom-div-icon',
      iconSize: [25, 25],
      iconAnchor: [12, 12]
    });
  };

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      // Create map instance
      const map = L.map(mapRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: true,
        preferCanvas: true, // Better performance for many markers
        maxZoom: 18,
        minZoom: 3
      });

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
        tileSize: 256,
        zoomOffset: 0
      }).addTo(map);

      // Create marker cluster group with custom options
      const clusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        chunkInterval: 200, // ms between processing chunks
        chunkDelay: 50,     // ms delay before processing next chunk
        maxClusterRadius: 50, // Maximum radius a cluster will cover
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        zoomToBoundsOnClick: true,
        iconCreateFunction: createClusterIcon,
        // Performance optimizations
        removeOutsideVisibleBounds: true,
        animate: true,
        animateAddingMarkers: false
      });

      // Store references
      mapInstanceRef.current = map;
      clusterGroupRef.current = clusterGroup;

      // Add cluster group to map
      map.addLayer(clusterGroup);

      // Map event listeners
      map.on('zoomend', () => {
        console.log('Current zoom level:', map.getZoom());
      });

      map.on('moveend', () => {
        console.log('Map moved to:', map.getCenter());
      });

      // Cluster event listeners
      clusterGroup.on('clusterclick', (event) => {
        const cluster = event.layer;
        const bounds = cluster.getBounds();
        
        console.log('Cluster clicked with', cluster.getChildCount(), 'markers');
        
        // Custom zoom-in behavior
        map.fitBounds(bounds, {
          padding: [20, 20],
          maxZoom: map.getZoom() + 2
        });

        // Call custom handler if provided
        if (onClusterClick) {
          onClusterClick(event, cluster);
        }
      });

      clusterGroup.on('spiderfied', (event) => {
        console.log('Cluster spiderfied with', event.markers.length, 'markers');
      });

      setMapReady(true);
      console.log('Map initialized successfully');

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        clusterGroupRef.current = null;
        setMapReady(false);
      }
    };
  }, [center, zoom, onClusterClick]);

  // Load markers with chunked processing for performance
  useEffect(() => {
    if (!mapReady || !clusterGroupRef.current || !dataToUse.length) return;

    setIsLoading(true);

    const loadMarkersChunked = async (events, chunkSize = 10) => {
      const clusterGroup = clusterGroupRef.current;
      
      // Clear existing markers
      clusterGroup.clearLayers();

      // Process events in chunks for better performance
      for (let i = 0; i < events.length; i += chunkSize) {
        const chunk = events.slice(i, i + chunkSize);
        
        const markers = chunk.map(event => {
          // Validate coordinates
          if (!event.lat || !event.lng || 
              isNaN(event.lat) || isNaN(event.lng) ||
              event.lat < -90 || event.lat > 90 ||
              event.lng < -180 || event.lng > 180) {
            console.warn('Invalid coordinates for event:', event);
            return null;
          }

          // Create marker with custom icon
          const marker = L.marker([event.lat, event.lng], {
            icon: getCategoryIcon(event.category)
          });

          // Create popup content
          const popupContent = `
            <div style="min-width: 200px;">
              <h3 style="margin: 0 0 10px 0; color: #2c3e50; font-size: 16px;">
                ${event.title}
              </h3>
              ${event.description ? `
                <p style="margin: 0 0 10px 0; color: #7f8c8d; font-size: 14px;">
                  ${event.description}
                </p>
              ` : ''}
              ${event.category ? `
                <div style="display: inline-block; background: #ecf0f1; padding: 4px 8px; border-radius: 12px; font-size: 12px; color: #2c3e50; text-transform: capitalize;">
                  ${event.category}
                </div>
              ` : ''}
              <div style="margin-top: 10px; font-size: 12px; color: #95a5a6;">
                📍 ${event.lat.toFixed(4)}, ${event.lng.toFixed(4)}
              </div>
            </div>
          `;

          marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'custom-popup'
          });

          // Marker click event
          marker.on('click', (e) => {
            console.log('Marker clicked:', event.title);
            if (onMarkerClick) {
              onMarkerClick(event, e);
            }
          });

          // Store event data on marker for reference
          marker.eventData = event;

          return marker;
        }).filter(Boolean); // Remove null markers

        // Add markers to cluster group
        markers.forEach(marker => clusterGroup.addLayer(marker));

        // Allow UI to update between chunks
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      console.log(`Loaded ${events.length} markers successfully`);
      setIsLoading(false);
    };

    loadMarkersChunked(dataToUse);
  }, [dataToUse, mapReady, onMarkerClick]);

  // Public methods for external control
  const mapControls = {
    // Zoom to specific location
    zoomToLocation: (lat, lng, zoom = 15) => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([lat, lng], zoom);
      }
    },

    // Fit map to show all markers
    fitToMarkers: () => {
      if (clusterGroupRef.current && mapInstanceRef.current) {
        const group = clusterGroupRef.current;
        if (group.getLayers().length > 0) {
          mapInstanceRef.current.fitBounds(group.getBounds(), { padding: [20, 20] });
        }
      }
    },

    // Get current map bounds
    getBounds: () => {
      return mapInstanceRef.current ? mapInstanceRef.current.getBounds() : null;
    },

    // Get markers in current view
    getVisibleMarkers: () => {
      if (!mapInstanceRef.current || !clusterGroupRef.current) return [];
      
      const bounds = mapInstanceRef.current.getBounds();
      const visibleMarkers = [];
      
      clusterGroupRef.current.eachLayer((layer) => {
        if (layer.getLatLng && bounds.contains(layer.getLatLng())) {
          visibleMarkers.push(layer.eventData);
        }
      });
      
      return visibleMarkers;
    },

    // Refresh markers
    refreshMarkers: () => {
      if (clusterGroupRef.current) {
        clusterGroupRef.current.refreshClusters();
      }
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: height }}>
      {/* Map container */}
      <div 
        ref={mapRef} 
        style={{ 
          width: '100%', 
          height: '100%',
          borderRadius: '8px',
          overflow: 'hidden'
        }} 
      />
      
      {/* Loading indicator */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '8px 12px',
          borderRadius: '4px',
          fontSize: '14px',
          zIndex: 1000
        }}>
          Loading markers...
        </div>
      )}

      {/* Map controls */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '10px',
        zIndex: 1000,
        display: 'flex',
        gap: '5px'
      }}>
        <button
          onClick={mapControls.fitToMarkers}
          style={{
            background: 'white',
            border: '1px solid #ccc',
            borderRadius: '4px',
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
          title="Fit to all markers"
        >
          🔍 Fit All
        </button>
        
        <button
          onClick={() => mapControls.zoomToLocation(center[0], center[1], zoom)}
          style={{
            background: 'white',
            border: '1px solid #ccc',
            borderRadius: '4px',
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
          title="Reset to default view"
        >
          🏠 Reset
        </button>
      </div>

      {/* Map info */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        background: 'rgba(255,255,255,0.9)',
        padding: '8px 12px',
        borderRadius: '4px',
        fontSize: '12px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        zIndex: 1000
      }}>
        📍 {dataToUse.length} locations
      </div>
    </div>
  );
};

export default MapComponent;
