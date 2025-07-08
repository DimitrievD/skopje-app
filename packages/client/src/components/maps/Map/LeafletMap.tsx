import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import { Icon, LatLngExpression, LatLngBounds } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LeafletMap.css';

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
  onClick?: () => void;
}

interface LeafletMapProps {
  center?: LatLngExpression;
  zoom?: number;
  markers?: MapMarker[];
  height?: string;
  width?: string;
  className?: string;
  onMapClick?: (event: L.LeafletMouseEvent) => void;
}

// Component to handle map bounds when markers change
const MapBounds: React.FC<{ markers: MapMarker[] }> = ({ markers }) => {
  const map = useMap();
  
  React.useEffect(() => {
    if (markers.length > 0) {
      const bounds = markers.map(marker => marker.position);
      if (bounds.length === 1) {
        map.setView(bounds[0], 15);
      } else if (bounds.length > 1) {
        const latLngBounds = new LatLngBounds(bounds as L.LatLngTuple[]);
        map.fitBounds(latLngBounds, { padding: [20, 20] });
      }
    }
  }, [markers, map]);

  return null;
};

// Component to handle map click events
const MapClickHandler: React.FC<{ onMapClick?: (event: L.LeafletMouseEvent) => void }> = ({ onMapClick }) => {
  useMapEvents({
    click: onMapClick || (() => {})
  });
  return null;
};

const LeafletMap: React.FC<LeafletMapProps> = ({
  center = [41.9973, 21.4280], // Default to Skopje, Macedonia
  zoom = 12,
  markers = [],
  height = '400px',
  width = '100%',
  className = '',
  onMapClick
}) => {
  const mapCenter = useMemo(() => {
    // If we have markers and no explicit center, use the first marker
    if (markers.length > 0 && Array.isArray(center) && center[0] === 41.9973 && center[1] === 21.4280) {
      return markers[0].position;
    }
    return center;
  }, [center, markers]);

  return (
    <div 
      className={`leaflet-map-wrapper ${className}`}
      style={{ height, width }}
    >
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {markers.map((marker) => (
          <Marker 
            key={marker.id} 
            position={marker.position}
            eventHandlers={{
              click: marker.onClick
            }}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{marker.title}</h3>
                {marker.description && (
                  <p className="text-sm text-gray-600 mt-1">{marker.description}</p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
        
        <MapBounds markers={markers} />
        <MapClickHandler onMapClick={onMapClick} />
      </MapContainer>
    </div>
  );
};

export default LeafletMap;
