// Core TypeScript interfaces for the homepage components

// For general content like guides, tips, or news
export interface IArticle {
  id: number;
  title: string;
  imageUrl: string;
  category: string; // e.g., "Outdoors", "Local Culture"
  summary?: string;
  linkUrl: string;
}

// For time-specific events
export interface IEvent {
  id: number;
  title: string;
  imageUrl: string;
  category: string; // e.g., "Festivals", "Music Events"
  startDate: string; // ISO 8601 date string
  endDate?: string;  // ISO 8601 date string
  isFree: boolean;
  linkUrl: string;
}

// Hero content interfaces
export interface IHeroBanner {
  id: number;
  title: string;
  imageUrl: string;
  summary: string;
  linkUrl: string;
}

export interface IFeaturedGridItem {
  id: number;
  title: string;
  imageUrl: string;
  category: string;
  linkUrl: string;
}

export interface IHeroContent {
  mainBanner: IHeroBanner;
  featuredGrid: IFeaturedGridItem[];
}

// API Response types
export interface HeroContentResponse {
  mainBanner: IHeroBanner;
  featuredGrid: IFeaturedGridItem[];
}

export interface EventsResponse extends Array<IEvent> {}

export interface ContentGridResponse extends Array<IArticle> {}

export interface AgendaResponse extends Array<IEvent> {}
