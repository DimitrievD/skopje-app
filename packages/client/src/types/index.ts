// Unified types for Events and Venues used throughout the application

export interface BaseLocation {
  id: number;
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Event extends BaseLocation {
  title: string;
  description: string;
  slug: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  price?: number;
  currency?: string;
  websiteUrl?: string;
  phone?: string;
  email?: string;
  isFeatured: boolean;
  isActive: boolean;
  mainImageUrl?: string;
  category: {
    id: number;
    name: string;
  };
  venue?: Venue;
  creator?: {
    id: number;
    username: string;
    firstName?: string;
    lastName?: string;
  };
  tags?: Array<{
    tag: {
      id: number;
      name: string;
    };
  }>;
}

export interface Venue extends BaseLocation {
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  openingHours?: string;
  mainImageUrl?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  isActive: boolean;
  owner?: {
    id: number;
    email: string;
    firstName?: string;
    lastName?: string;
  };
  events?: Event[]; // Events happening at this venue
}

// Map-specific types
export interface MapItem {
  id: number;
  type: 'event' | 'venue';
  position: [number, number];
  title: string;
  description?: string;
  data: Event | Venue; // Full data object
}

// For agenda/event list display
export interface EventSummary {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  price?: number;
  currency?: string;
  venue?: {
    id: number;
    name: string;
  };
}

// Type guards
export const isEvent = (item: Event | Venue): item is Event => {
  return 'startDate' in item;
};

export const isVenue = (item: Event | Venue): item is Venue => {
  return 'name' in item && !('startDate' in item);
};

// Utility functions
export const formatPrice = (price?: number, currency?: string): string => {
  if (!price) return 'Free';
  return `${price} ${currency || 'EUR'}`;
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};

export const formatTime = (timeString?: string): string => {
  if (!timeString) return '';
  return timeString;
};

export const formatDateTime = (dateString: string, timeString?: string): string => {
  const date = formatDate(dateString);
  const time = formatTime(timeString);
  return time ? `${date} at ${time}` : date;
};

// Convert API response to our unified types
export const normalizeEvent = (apiEvent: any): Event => { // eslint-disable-line @typescript-eslint/no-explicit-any
  return {
    id: apiEvent.id,
    title: apiEvent.title,
    description: apiEvent.description,
    slug: apiEvent.slug,
    startDate: apiEvent.startDate || apiEvent.start_date,
    endDate: apiEvent.endDate || apiEvent.end_date,
    startTime: apiEvent.startTime || apiEvent.start_time,
    endTime: apiEvent.endTime || apiEvent.end_time,
    price: apiEvent.price,
    currency: apiEvent.currency || 'EUR',
    websiteUrl: apiEvent.websiteUrl || apiEvent.website_url,
    phone: apiEvent.phone,
    email: apiEvent.email,
    isFeatured: apiEvent.isFeatured || apiEvent.is_featured || false,
    isActive: apiEvent.isActive || apiEvent.is_active || true,
    mainImageUrl: apiEvent.mainImageUrl || apiEvent.main_image_url,
    latitude: apiEvent.location?.latitude || apiEvent.latitude || apiEvent.venue?.latitude || 0,
    longitude: apiEvent.location?.longitude || apiEvent.longitude || apiEvent.venue?.longitude || 0,
    address: apiEvent.location?.address || apiEvent.address || apiEvent.venue?.address,
    category: apiEvent.category || { id: 1, name: 'Event' },
    venue: apiEvent.venue ? normalizeVenue(apiEvent.venue) : undefined,
    creator: apiEvent.creator,
    tags: apiEvent.tags
  };
};

export const normalizeVenue = (apiVenue: any): Venue => { // eslint-disable-line @typescript-eslint/no-explicit-any
  return {
    id: apiVenue.id,
    name: apiVenue.name,
    description: apiVenue.description,
    phone: apiVenue.phone,
    email: apiVenue.email,
    websiteUrl: apiVenue.websiteUrl || apiVenue.website_url,
    openingHours: apiVenue.openingHours || apiVenue.opening_hours,
    mainImageUrl: apiVenue.mainImageUrl || apiVenue.main_image_url,
    category: apiVenue.category,
    rating: apiVenue.rating || 0,
    reviewCount: apiVenue.reviewCount || apiVenue.review_count || 0,
    isActive: apiVenue.isActive || apiVenue.is_active || true,
    latitude: apiVenue.location?.latitude || apiVenue.latitude || 0,
    longitude: apiVenue.location?.longitude || apiVenue.longitude || 0,
    address: apiVenue.location?.address || apiVenue.address,
    owner: apiVenue.owner,
    events: apiVenue.events ? apiVenue.events.map(normalizeEvent) : []
  };
};
