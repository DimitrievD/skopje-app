import { HeroContentResponse, EventsResponse, ContentGridResponse, AgendaResponse } from '../interfaces/data-types';
import config from '../config';

// Get hero content for the main banner and featured grid
export const fetchHeroContent = async (): Promise<HeroContentResponse> => {
  const response = await fetch(`${config.apiUrl.replace('/api', '')}/api/hero-content`);
  if (!response.ok) {
    throw new Error('Failed to fetch hero content');
  }
  return response.json();
};

// Get weekend events for the carousel
export const fetchWeekendEvents = async (): Promise<EventsResponse> => {
  const response = await fetch(`${config.apiUrl.replace('/api', '')}/api/events/weekend`);
  if (!response.ok) {
    throw new Error('Failed to fetch weekend events');
  }
  return response.json();
};

// Get content grid items by type (discover, recreation, etc.)
export const fetchContentGrid = async (type: string): Promise<ContentGridResponse> => {
  const response = await fetch(`${config.apiUrl.replace('/api', '')}/api/content-grid/${type}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch content grid for type: ${type}`);
  }
  return response.json();
};

// Get upcoming agenda events
export const fetchUpcomingAgenda = async (): Promise<AgendaResponse> => {
  const response = await fetch(`${config.apiUrl.replace('/api', '')}/api/agenda/upcoming`);
  if (!response.ok) {
    throw new Error('Failed to fetch upcoming agenda');
  }
  return response.json();
};
