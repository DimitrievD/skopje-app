// Updated types to match Java Spring Boot backend structure

export interface BaseModel {
  id: string;
  createdOn: string;
  createdBy?: string;
  modifiedOn?: string;
  modifiedBy?: string;
  deleted?: boolean;
}

export interface Location extends BaseModel {
  name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

export interface Category extends BaseModel {
  name: string;
  description?: string;
  type: string;
}

export interface Tag extends BaseModel {
  name: string;
}

export interface User extends BaseModel {
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
  role: string;
  isEmailVerified: boolean;
}

export interface Event extends BaseModel {
  title: string;
  description: string;
  slug: string;
  mainImageUrl?: string;
  price?: number;
  currency: string;
  websiteUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  startDate: string;
  endDate: string;
  creator?: User;
  location?: Location;
  category?: Category;
  venue?: Venue;
  tags?: Tag[];
}

export interface Venue extends BaseModel {
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  mainImageUrl?: string;
  openingHours?: string;
  isActive: boolean;
  owner?: User;
  location?: Location;
  category?: Category;
  events?: Event[];
  rating?: number;
  reviewCount?: number;
}

export interface Article extends BaseModel {
  title: string;
  slug: string;
  content: string;
  mainImageUrl?: string;
  status: string;
  publishedAt?: string;
  author?: User;
  venues?: Venue[];
  events?: Event[];
}

export interface VenueRating extends BaseModel {
  rating: number;
  comment?: string;
  user?: User;
  venue?: Venue;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  timestamp?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    items: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  timestamp: string;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  username?: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data: {
    user: User;
    token: string;
  };
}

// Event creation/update types
export interface CreateEventRequest {
  title: string;
  description: string;
  categoryId: string;
  locationId: string;
  venueId?: string;
  price?: number;
  currency?: string;
  websiteUrl?: string;
  startDate: string;
  endDate: string;
  isFeatured?: boolean;
  isActive?: boolean;
}

// Venue creation/update types
export interface CreateVenueRequest {
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  mainImageUrl?: string;
  openingHours?: string;
  isActive?: boolean;
  ownerId: string;
  categoryId: string;
  locationId: string;
}

// Legacy compatibility types (for existing components)
export interface BaseLocation {
  id: string | number;
  latitude?: number;
  longitude?: number;
  address?: string;
}

// Map-specific types
export interface MapItem {
  id: string | number;
  type: 'event' | 'venue';
  position: [number, number];
  title: string;
  description?: string;
  data: Event | Venue;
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

// Convert API response to our unified types (for backward compatibility)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const normalizeEvent = (apiEvent: Record<string, any>): Event => {
  return {
    id: apiEvent.id,
    title: apiEvent.title,
    description: apiEvent.description,
    slug: apiEvent.slug,
    startDate: apiEvent.startDate || apiEvent.start_date,
    endDate: apiEvent.endDate || apiEvent.end_date,
    price: apiEvent.price,
    currency: apiEvent.currency || 'EUR',
    websiteUrl: apiEvent.websiteUrl || apiEvent.website_url,
    isFeatured: apiEvent.isFeatured || apiEvent.is_featured || false,
    isActive: apiEvent.isActive || apiEvent.is_active || true,
    mainImageUrl: apiEvent.mainImageUrl || apiEvent.main_image_url,
    category: apiEvent.category,
    location: apiEvent.location,
    venue: apiEvent.venue,
    creator: apiEvent.creator,
    tags: apiEvent.tags,
    createdOn: apiEvent.createdOn || new Date().toISOString(),
    createdBy: apiEvent.createdBy,
    modifiedOn: apiEvent.modifiedOn,
    modifiedBy: apiEvent.modifiedBy,
    deleted: apiEvent.deleted || false
  };
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const normalizeVenue = (apiVenue: Record<string, any>): Venue => {
  return {
    id: apiVenue.id,
    name: apiVenue.name,
    description: apiVenue.description,
    phone: apiVenue.phone,
    email: apiVenue.email,
    websiteUrl: apiVenue.websiteUrl || apiVenue.website_url,
    openingHours: apiVenue.openingHours || apiVenue.opening_hours,
    mainImageUrl: apiVenue.mainImageUrl || apiVenue.main_image_url,
    isActive: apiVenue.isActive || apiVenue.is_active || true,
    owner: apiVenue.owner,
    location: apiVenue.location,
    category: apiVenue.category,
    events: apiVenue.events ? apiVenue.events.map(normalizeEvent) : [],
    createdOn: apiVenue.createdOn || new Date().toISOString(),
    createdBy: apiVenue.createdBy,
    modifiedOn: apiVenue.modifiedOn,
    modifiedBy: apiVenue.modifiedBy,
    deleted: apiVenue.deleted || false
  };
};
