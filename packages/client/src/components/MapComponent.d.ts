// MapComponent.d.ts
import React from 'react';

interface MapEvent {
  id: number;
  lat: number;
  lng: number;
  title: string;
  description: string;
  category: string;
}

interface MapComponentProps {
  events?: MapEvent[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onMarkerClick?: (event: any, marker: any) => void;
  onClusterClick?: (event: any, cluster: any) => void;
}

declare const MapComponent: React.FC<MapComponentProps>;

export { MapEvent, MapComponentProps };
export default MapComponent;
