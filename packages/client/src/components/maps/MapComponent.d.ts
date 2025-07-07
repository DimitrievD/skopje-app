// MapComponent.d.ts
import L from 'leaflet';

export interface MapEvent {
  id: number | string;
  lat: number;
  lng: number;
  title: string;
  description: string;
  category: string;
}

export interface MapComponentProps {
  events?: MapEvent[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onMarkerClick?: (event: MapEvent, markerEvent: L.LeafletMouseEvent) => void;
  onClusterClick?: (clusterEvent: L.LeafletMouseEvent, cluster: L.MarkerCluster, markers: L.Marker[]) => void;
}