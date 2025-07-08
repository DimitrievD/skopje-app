import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import './MapComponent.css';

// Fix for default markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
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
  const clusterGroupRef = useRef(null);  const [isLoading, setIsLoading] = useState(false);
  const [mapReady, setMapReady] = useState(false);
    // Cache for popup data to avoid repeated API calls
  const popupCacheRef = useRef(new Map());
  // Keep track of currently open popup
  const currentPopupRef = useRef(null);
  // Store the loaded events to prevent unnecessary reloads
  const loadedEventsRef = useRef(null);
  const markersLoadedRef = useRef(false);

  const onMarkerClickHandlerRef = useRef(onMarkerClick);
  const onClusterClickHandlerRef = useRef(onClusterClick);

  useEffect(() => {
    onMarkerClickHandlerRef.current = onMarkerClick;
  }, [onMarkerClick]);

  useEffect(() => {
    onClusterClickHandlerRef.current = onClusterClick;
  }, [onClusterClick]);
  // Custom cluster icon creation function with improved styling
  const createClusterIcon = (cluster) => {
    const count = cluster.getChildCount();
    let className = 'marker-cluster-small';
    let size = 40;
    let fontSize = '12px';

    if (count < 10) {
      className = 'marker-cluster-small';
      size = 40;
      fontSize = '12px';
    } else if (count < 100) {
      className = 'marker-cluster-medium';
      size = 50;
      fontSize = '14px';
    } else {
      className = 'marker-cluster-large';
      size = 60;
      fontSize = '16px';
    }

    return new L.DivIcon({
      html: `
        <div style="
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: ${fontSize};
          cursor: pointer;
          transition: all 0.2s ease;
        " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
          ${count}
        </div>
      `,
      className: `marker-cluster ${className}`,
      iconSize: new L.Point(size, size),
      iconAnchor: [size/2, size/2]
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
      const map = L.map(mapRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: true,
        preferCanvas: true,
        maxZoom: 18,
        minZoom: 3,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const clusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: (zoom) => {
          // Dynamic cluster radius based on zoom level
          if (zoom <= 10) return 80;  // Large radius for far out views
          if (zoom <= 13) return 60;  // Medium radius for city views
          if (zoom <= 15) return 40;  // Smaller radius for neighborhood views
          return 20;                  // Very small radius for close-up views
        },
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        zoomToBoundsOnClick: true,
        removeOutsideVisibleBounds: true,
        animate: true,
        animateAddingMarkers: true,
        disableClusteringAtZoom: 17, // Disable clustering when very close
        iconCreateFunction: createClusterIcon,
      });

      mapInstanceRef.current = map;
      clusterGroupRef.current = clusterGroup;
      map.addLayer(clusterGroup);

      // Event listener for closing popups
      map.on('click', () => {
        if (currentPopupRef.current && mapInstanceRef.current) {
          mapInstanceRef.current.closePopup();
          currentPopupRef.current = null;
        }
      });
      
      // Enhanced event listener for cluster clicks
      clusterGroup.on('clusterclick', (event) => {
        const cluster = event.layer;
        const childMarkers = cluster.getAllChildMarkers();
        
        console.log(`Cluster clicked with ${childMarkers.length} markers`);
        
        // Get current zoom level to determine action
        const currentZoom = map.getZoom();
        const maxZoom = map.getMaxZoom();
        
        // If we're not at max zoom and cluster has many markers, zoom to bounds
        if (currentZoom < maxZoom - 2 && childMarkers.length > 3) {
          map.fitBounds(cluster.getBounds(), {
            padding: [20, 20],
            maxZoom: Math.min(currentZoom + 3, maxZoom - 1),
            animate: true,
            duration: 0.5
          });
        } else {
          // If we're close to max zoom or few markers, spiderfy
          cluster.spiderfy();
        }

        // Call custom handler if provided
        if (onClusterClickHandlerRef.current) {
          onClusterClickHandlerRef.current(event, cluster, childMarkers);
        }
      });

      setMapReady(true);
      console.log('Map initialized successfully');

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    // Cleanup function: runs only when the component unmounts
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        clusterGroupRef.current = null;
        setMapReady(false);
      }
    };
    // The empty dependency array ensures this runs ONLY ONCE.
    // center and zoom are only used for initial setup and don't need to trigger re-initialization
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Intentionally empty - map should only initialize once
  // Load markers with chunked processing for performance
  useEffect(() => {
    if (!mapReady || !clusterGroupRef.current || !events || !events.length) {
      console.log('Map not ready or no events provided');
      return;
    }

    // Check if we need to reload markers
    const eventsChanged = JSON.stringify(loadedEventsRef.current) !== JSON.stringify(events);
    if (!eventsChanged && markersLoadedRef.current) {
      return; // Skip reload if events haven't changed
    }

    console.log(`Loading ${events.length} events onto map`);
    setIsLoading(true);
    markersLoadedRef.current = false;

    const loadMarkersChunked = async (events, chunkSize = 10) => {
      const clusterGroup = clusterGroupRef.current;
      
      // Clear existing markers only if we're actually reloading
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
          }          // Create marker with custom icon
          const marker = L.marker([event.lat, event.lng], {
            icon: getCategoryIcon(event.category)
          });          // Bind enhanced popup content on marker creation
          const locationKey = `${event.lat}_${event.lng}_${event.title}`;
            // Create initial popup with basic content
          const basicPopupContent = `
            <div style="min-width: 250px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
              <h3 style="margin: 0 0 10px 0; color: #2c3e50; font-size: 16px;">
                ${event.title}
              </h3>
              ${event.description ? `
                <p style="margin: 0 0 10px 0; color: #7f8c8d; font-size: 14px;">
                  ${event.description}
                </p>
              ` : ''}
              ${event.category ? `
                <div style="display: inline-block; background: #ecf0f1; padding: 4px 8px; border-radius: 12px; font-size: 12px; color: #2c3e50; text-transform: capitalize; margin-bottom: 10px;">
                  ${event.category}
                </div>
              ` : ''}
              <div style="text-align: center; padding: 15px; color: #666; border-top: 1px solid #eee; margin-top: 10px;">
                <div style="font-size: 13px; margin-bottom: 8px;">Loading event details...</div>
                <div style="width: 16px; height: 16px; border: 2px solid #ddd; border-top: 2px solid #2196F3; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
              </div>
              <div style="margin-top: 10px; font-size: 12px; color: #95a5a6; text-align: center;">
                📍 ${event.lat.toFixed(4)}, ${event.lng.toFixed(4)}
              </div>
            </div>
          `;          marker.bindPopup(basicPopupContent, {
            maxWidth: 400,
            className: 'custom-popup',
            closeOnEscapeKey: true,
            autoClose: false,
            closeOnClick: false,
            keepInView: true
          });// Create enhanced popup content with location events
          const createEnhancedPopup = async (locationKey) => {
            // Check cache first
            if (popupCacheRef.current.has(locationKey)) {
              return popupCacheRef.current.get(locationKey);
            }

            try {              // Check if this location has events associated with it
              const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/locations/search?q=${encodeURIComponent(event.title)}`);
              if (response.ok) {
                const locations = await response.json();
                const matchingLocation = locations.find(loc => 
                  Math.abs(loc.latitude - event.lat) < 0.001 && 
                  Math.abs(loc.longitude - event.lng) < 0.001
                );
                
                if (matchingLocation && matchingLocation.id) {
                  // Fetch location events using the new efficient endpoint
                  const eventsResponse = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/locations/${matchingLocation.id}/events?limit=5`);
                  if (eventsResponse.ok) {
                    const locationEventsData = await eventsResponse.json();
                    
                    if (locationEventsData.events && locationEventsData.events.length > 0) {
                      const popupContent = `
                        <div style="min-width: 300px; max-width: 400px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                          <div style="border-bottom: 2px solid #e3f2fd; padding-bottom: 12px; margin-bottom: 16px;">
                            <h3 style="margin: 0 0 8px 0; color: #1976d2; font-size: 18px; font-weight: 600;">
                              ${locationEventsData.location.name}
                            </h3>
                            ${locationEventsData.location.address ? `
                              <div style="font-size: 13px; color: #666; margin-bottom: 8px;">
                                📍 ${locationEventsData.location.address}
                              </div>
                            ` : ''}
                            ${locationEventsData.location.description ? `
                              <p style="margin: 0; color: #555; font-size: 14px; line-height: 1.4;">
                                ${locationEventsData.location.description}
                              </p>
                            ` : ''}
                          </div>
                          
                          <div style="margin-bottom: 16px;">
                            <div style="font-size: 16px; font-weight: 600; color: #4CAF50; margin-bottom: 12px;">
                              🎉 ${locationEventsData.totalUpcomingEvents} Upcoming Event${locationEventsData.totalUpcomingEvents !== 1 ? 's' : ''}
                            </div>
                            
                            <div style="max-height: 250px; overflow-y: auto;">
                              ${locationEventsData.events.map((evt, index) => `
                                <div style="margin-bottom: 12px; padding: 12px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid ${index === 0 ? '#4CAF50' : index === 1 ? '#2196F3' : index === 2 ? '#FF9800' : '#9C27B0'};">
                                  <div style="font-weight: 600; margin-bottom: 6px; font-size: 15px; color: #333;">
                                    ${evt.name}
                                  </div>
                                  ${evt.description ? `
                                    <div style="font-size: 13px; color: #666; margin-bottom: 8px; line-height: 1.3;">
                                      ${evt.description.length > 100 ? evt.description.substring(0, 100) + '...' : evt.description}
                                    </div>
                                  ` : ''}
                                  <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 6px;">
                                    <div style="font-size: 13px; color: #555; display: flex; align-items: center; gap: 4px;">
                                      <span style="color: #4CAF50;">📅</span>
                                      ${new Date(evt.start_date).toLocaleDateString('en-US', { 
                                        weekday: 'short', 
                                        month: 'short', 
                                        day: 'numeric',
                                        year: 'numeric'
                                      })}
                                    </div>
                                    ${evt.start_time ? `
                                      <div style="font-size: 13px; color: #555; display: flex; align-items: center; gap: 4px;">
                                        <span style="color: #2196F3;">⏰</span>
                                        ${evt.start_time}
                                      </div>
                                    ` : ''}
                                  </div>
                                  ${evt.price !== undefined ? `
                                    <div style="font-size: 13px; margin-top: 6px;">
                                      ${evt.price > 0 ? `
                                        <span style="color: #FF9800; font-weight: 500;">💰 ${evt.price} ${evt.currency || 'MKD'}</span>
                                      ` : `
                                        <span style="color: #4CAF50; font-weight: 500;">🆓 Free Entry</span>
                                      `}
                                    </div>
                                  ` : ''}
                                  ${evt.website_url ? `
                                    <div style="margin-top: 8px;">
                                      <a href="${evt.website_url}" target="_blank" style="color: #1976d2; text-decoration: none; font-size: 12px;">
                                        🔗 More Info
                                      </a>
                                    </div>
                                  ` : ''}
                                </div>
                              `).join('')}
                            </div>
                            
                            ${locationEventsData.totalUpcomingEvents > 5 ? `
                              <div style="margin-top: 12px; padding: 8px; background: #e3f2fd; border-radius: 6px; text-align: center; font-size: 13px; color: #1976d2;">
                                +${locationEventsData.totalUpcomingEvents - 5} more event${locationEventsData.totalUpcomingEvents - 5 !== 1 ? 's' : ''} at this location
                              </div>
                            ` : ''}
                          </div>
                          
                          <div style="padding-top: 12px; border-top: 1px solid #e0e0e0; font-size: 12px; color: #999; text-align: center;">
                            📍 ${event.lat.toFixed(4)}, ${event.lng.toFixed(4)}
                          </div>
                        </div>
                      `;

                      // Cache the result
                      popupCacheRef.current.set(locationKey, popupContent);
                      return popupContent;
                    }
                  }
                }
              }
            } catch (error) {
              console.debug('Could not fetch location events for popup:', error);
            }
            
            // Fallback popup for basic location info
            const fallbackPopup = `
              <div style="min-width: 250px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                <h3 style="margin: 0 0 10px 0; color: #2c3e50; font-size: 16px;">
                  ${event.title}
                </h3>
                ${event.description ? `
                  <p style="margin: 0 0 10px 0; color: #7f8c8d; font-size: 14px;">
                    ${event.description}
                  </p>
                ` : ''}
                ${event.category ? `
                  <div style="display: inline-block; background: #ecf0f1; padding: 4px 8px; border-radius: 12px; font-size: 12px; color: #2c3e50; text-transform: capitalize; margin-bottom: 10px;">
                    ${event.category}
                  </div>
                ` : ''}
                <div style="margin-top: 10px; font-size: 12px; color: #95a5a6;">
                  📍 ${event.lat.toFixed(4)}, ${event.lng.toFixed(4)}
                </div>
              </div>
            `;
              // Cache the fallback too
            popupCacheRef.current.set(locationKey, fallbackPopup);
            return fallbackPopup;
          };          // Marker click event - load enhanced content and zoom
          marker.on('click', async (e) => {
            console.log('Marker clicked:', event.title);
            
            // Close any currently open popup
            if (currentPopupRef.current && mapInstanceRef.current) {
              mapInstanceRef.current.closePopup();
            }
            
            // Store reference to this marker's popup
            currentPopupRef.current = marker;
            
            // Zoom to the marker location first
            if (mapInstanceRef.current) {
              mapInstanceRef.current.setView([event.lat, event.lng], 16, {
                animate: true,
                duration: 0.5
              });
            }
            
            // Small delay to let zoom animation start, then show popup
            setTimeout(async () => {
              // Show the basic popup first
              marker.openPopup();
              
              // Load enhanced content
              try {
                const enhancedContent = await createEnhancedPopup(locationKey);
                // Check if this is still the current popup and it's open
                if (currentPopupRef.current === marker && marker.isPopupOpen()) {
                  marker.setPopupContent(enhancedContent);
                }
              } catch (error) {
                console.error('Error loading enhanced popup content:', error);
                // Fallback to basic content if enhancement fails
                const fallbackContent = `
                  <div style="min-width: 250px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                    <h3 style="margin: 0 0 10px 0; color: #2c3e50; font-size: 16px;">
                      ${event.title}
                    </h3>
                    ${event.description ? `
                      <p style="margin: 0 0 10px 0; color: #7f8c8d; font-size: 14px;">
                        ${event.description}
                      </p>
                    ` : ''}
                    ${event.category ? `
                      <div style="display: inline-block; background: #ecf0f1; padding: 4px 8px; border-radius: 12px; font-size: 12px; color: #2c3e50; text-transform: capitalize; margin-bottom: 10px;">
                        ${event.category}
                      </div>
                    ` : ''}
                    <div style="margin-top: 10px; font-size: 12px; color: #95a5a6;">
                      📍 ${event.lat.toFixed(4)}, ${event.lng.toFixed(4)}
                    </div>
                  </div>
                `;
                if (currentPopupRef.current === marker && marker.isPopupOpen()) {
                  marker.setPopupContent(fallbackContent);
                }
              }
            }, 300); // Delay to let zoom animation start
            
            // Call custom handler if provided, but prevent it from interfering
            // Use setTimeout to ensure it doesn't block popup operations
            setTimeout(() => {
              if (onMarkerClick) {
                try {
                  onMarkerClick(event, e);
                } catch (error) {
                  console.error('Error in custom marker click handler:', error);
                }
              }            }, 50);
          });

          // Handle popup close to clear current popup reference
          marker.on('popupclose', () => {
            if (currentPopupRef.current === marker) {
              currentPopupRef.current = null;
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
      }      console.log(`Loaded ${events.length} markers successfully`);
      setIsLoading(false);
      
      // Update the loaded events reference and mark as loaded
      loadedEventsRef.current = [...events];
      markersLoadedRef.current = true;
    };    loadMarkersChunked(events);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events, mapReady]); // Only depend on events from backend and map readiness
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

      {/* No events indicator */}
      {!isLoading && (!events || events.length === 0) && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(255,255,255,0.95)',
          padding: '20px',
          borderRadius: '8px',
          fontSize: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          zIndex: 1000,
          textAlign: 'center',
          color: '#666'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>📍</div>
          <div>No events or venues to display</div>
          <div style={{ fontSize: '14px', marginTop: '4px', color: '#999' }}>
            Events will appear here when loaded from the backend
          </div>
        </div>
      )}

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
        📍 {events?.length || 0} locations
      </div>
    </div>
  );
};

export default MapComponent;
