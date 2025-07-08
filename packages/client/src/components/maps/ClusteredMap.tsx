import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { Icon, LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'react-leaflet-markercluster/dist/styles.min.css';
import './ClusteredMap.css';

// Fix for default marker icons in React Leaflet
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapMarker {
  id: string | number;
  position: LatLngExpression;
  title: string;
  description?: string;
  type?: 'event' | 'venue';
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  price?: number;
  currency?: string;
  websiteUrl?: string;
  address?: string;
  onClick?: () => void;
  onEventClick?: (eventId: number) => void;
}

interface ClusteredMapProps {
  center?: LatLngExpression;
  zoom?: number;
  markers?: MapMarker[];
  height?: string;
  width?: string;
  className?: string;
}

const ClusteredMap: React.FC<ClusteredMapProps> = ({
  center = [41.9973, 21.4280], // Default to Skopje, Macedonia
  zoom = 12,
  markers = [],
  height = '400px',
  width = '100%',
  className = ''
}) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (timeString?: string) => {
    if (!timeString) return '';
    return timeString;
  };

  const formatPrice = (price?: number, currency?: string) => {
    if (!price || price === 0) return 'Free';
    const symbol = currency === 'EUR' ? '€' : currency === 'MKD' ? 'МКД' : '';
    return `${price}${symbol}`;
  };
  return (
    <div 
      className={`clustered-map-wrapper ${className}`}
      style={{ height, width }}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={50}
          spiderfyOnMaxZoom={true}
          showCoverageOnHover={false}
          zoomToBoundsOnClick={true}
          removeOutsideVisibleBounds={true}
        >
          {markers.map((marker) => (
            <Marker 
              key={marker.id} 
              position={marker.position}
              eventHandlers={{
                click: marker.onClick
              }}
            >
              <Popup maxWidth={300} minWidth={250}>
                <div className="p-2">
                  <div className="font-semibold mb-2 text-lg">{marker.title}</div>
                  
                  {marker.type && (
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mb-2 ${
                      marker.type === 'event' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {marker.type === 'event' ? 'Event' : 'Venue'}
                    </span>
                  )}
                  
                  {marker.description && (
                    <p className="text-sm text-gray-600 mb-3">{marker.description}</p>
                  )}
                  
                  {marker.address && (
                    <p className="text-sm text-gray-500 mb-2">
                      📍 {marker.address}
                    </p>
                  )}
                  
                  {marker.type === 'event' && (
                    <div className="space-y-1 mb-3">
                      {(marker.startDate || marker.endDate) && (
                        <p className="text-sm text-gray-600">
                          📅 {formatDate(marker.startDate)}
                          {marker.endDate && marker.endDate !== marker.startDate && 
                            ` - ${formatDate(marker.endDate)}`}
                        </p>
                      )}
                      
                      {(marker.startTime || marker.endTime) && (
                        <p className="text-sm text-gray-600">
                          🕒 {formatTime(marker.startTime)}
                          {marker.endTime && marker.endTime !== marker.startTime && 
                            ` - ${formatTime(marker.endTime)}`}
                        </p>
                      )}
                      
                      <p className="text-sm font-medium text-green-600">
                        💰 {formatPrice(marker.price, marker.currency)}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex flex-col gap-2 mt-3">
                    {marker.type === 'event' && marker.onEventClick && (
                      <button
                        onClick={() => marker.onEventClick && marker.onEventClick(Number(marker.id.toString().split('-')[1] || marker.id))}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                      >
                        View Event Details
                      </button>
                    )}
                    
                    {marker.websiteUrl && (
                      <a
                        href={marker.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-sm underline"
                      >
                        Visit Website
                      </a>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default ClusteredMap;
