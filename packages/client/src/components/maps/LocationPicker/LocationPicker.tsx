import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LocationPicker.css';

// Fix for default markers
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

L.Marker.prototype.options.icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface LocationPickerProps {
  initialLat?: number;
  initialLng?: number;
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
  height?: number;
  className?: string;
}

interface MapClickHandlerProps {
  onLocationSelect: (lat: number, lng: number) => void;
  setClickedPosition: (position: [number, number] | null) => void;
}

const MapClickHandler: React.FC<MapClickHandlerProps> = ({ onLocationSelect, setClickedPosition }) => {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setClickedPosition([lat, lng]);
      
      // Try to get address from reverse geocoding
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
        );
        const data = await response.json();
        const address = data?.display_name || '';
        onLocationSelect(lat, lng);
      } catch (error) {
        console.warn('Could not get address for coordinates:', error);
        onLocationSelect(lat, lng);
      }
    },
  });
  return null;
};

const LocationPicker: React.FC<LocationPickerProps> = ({
  initialLat = 41.9981, // Default to Skopje center
  initialLng = 21.4254,
  onLocationSelect,
  height = 400,
  className = ''
}) => {
  const [clickedPosition, setClickedPosition] = useState<[number, number] | null>(
    initialLat && initialLng ? [initialLat, initialLng] : null
  );
  const [isLoading, setIsLoading] = useState(false);

  // Update clicked position when initial coordinates change
  useEffect(() => {
    if (initialLat && initialLng) {
      setClickedPosition([initialLat, initialLng]);
    }
  }, [initialLat, initialLng]);

  const handleLocationSelect = (lat: number, lng: number, address?: string) => {
    setIsLoading(true);
    onLocationSelect(lat, lng, address);
    setTimeout(() => setIsLoading(false), 300); // Brief loading state for feedback
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setClickedPosition([lat, lng]);
          handleLocationSelect(lat, lng);
        },
        (error) => {
          console.error('Error getting current location:', error);
          setIsLoading(false);
          alert('Could not get your current location. Please click on the map to select a location.');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className={`location-picker ${className}`}>
      <div className="location-picker-header">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          📍 Select Event Location
        </h4>
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={getCurrentLocation}
            disabled={isLoading}
            className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {isLoading ? '📍 Getting...' : '📍 Use My Location'}
          </button>
          <div className="text-xs text-gray-500 flex items-center">
            💡 Click anywhere on the map to set the event location
          </div>
        </div>
        {clickedPosition && (
          <div className="text-xs text-gray-600 mb-2 p-2 bg-green-50 rounded border">
            ✅ Selected: {clickedPosition[0].toFixed(6)}, {clickedPosition[1].toFixed(6)}
          </div>
        )}
      </div>
      
      <div 
        className="location-picker-map" 
        style={{ height: `${height}px` }}
      >
        <MapContainer
          center={[initialLat, initialLng]}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapClickHandler 
            onLocationSelect={handleLocationSelect}
            setClickedPosition={setClickedPosition}
          />
          
          {clickedPosition && (
            <Marker position={clickedPosition}>
            </Marker>
          )}
        </MapContainer>
      </div>
      
      <div className="location-picker-footer mt-2">
        <p className="text-xs text-gray-500">
          You can also manually enter coordinates below the map, or search for existing locations above.
        </p>
      </div>
    </div>
  );
};

export default LocationPicker;
