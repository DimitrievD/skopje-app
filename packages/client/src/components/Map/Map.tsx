import React from 'react';
import LeafletMap from './LeafletMap';
import { LatLngExpression } from 'leaflet';

interface MapMarker {
  id: string | number;
  position: LatLngExpression;
  title: string;
  description?: string;
  onClick?: () => void;
}

interface MapProps {
  center?: LatLngExpression;
  zoom?: number;
  markers?: MapMarker[];
  height?: string;
  width?: string;
  className?: string;
  onMapClick?: (event: L.LeafletMouseEvent) => void;
}

const Map: React.FC<MapProps> = (props) => {
  return <LeafletMap {...props} />;
};

export default Map;