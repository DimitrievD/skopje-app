import { HeroContentResponse, EventsResponse, ContentGridResponse, AgendaResponse } from '../interfaces/data-types';

// Mock Hero Content
export const mockHeroContent: HeroContentResponse = {
  mainBanner: {
    id: 1,
    title: "Discover Skopje's Hidden Gems",
    summary: "Explore the vibrant culture, stunning architecture, and rich history of North Macedonia's capital city.",
    imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    linkUrl: "/discover"
  },
  featuredGrid: [
    {
      id: 1,
      title: "Stone Bridge Walking Tour",
      category: "Culture",
      imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      linkUrl: "/events/stone-bridge-tour"
    },
    {
      id: 2,
      title: "Local Food Festival",
      category: "Food",
      imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      linkUrl: "/events/food-festival"
    },
    {
      id: 3,
      title: "Art Gallery Exhibition",
      category: "Art",
      imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      linkUrl: "/events/art-exhibition"
    },
    {
      id: 4,
      title: "Weekend Market",
      category: "Shopping",
      imageUrl: "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      linkUrl: "/events/weekend-market"
    }
  ]
};

// Mock Weekend Events
export const mockWeekendEvents: EventsResponse = [
  {
    id: 1,
    title: "Jazz Night at Philharmonic",
    startDate: "2025-06-28T20:00:00Z",
    category: "Music",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    isFree: false,
    linkUrl: "/events/jazz-night"
  },
  {
    id: 2,
    title: "Old Bazaar Food Tour",
    startDate: "2025-06-29T11:00:00Z",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    isFree: false,
    linkUrl: "/events/food-tour"
  },
  {
    id: 3,
    title: "Matka Canyon Hiking",
    startDate: "2025-06-29T09:00:00Z",
    category: "Recreation",
    imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    isFree: true,
    linkUrl: "/events/matka-hiking"
  }
];

// Mock Content Grid - Discover
export const mockDiscoverContent: ContentGridResponse = [
  {
    id: 1,
    title: "Explore the Stone Bridge",
    summary: "Walk across Skopje's most iconic landmark connecting the old and new parts of the city.",
    imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Landmarks",
    linkUrl: "/discover/stone-bridge"
  },
  {
    id: 2,
    title: "Old Bazaar Adventures",
    summary: "Immerse yourself in the largest bazaar in the Balkans with traditional crafts and cuisine.",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Culture",
    linkUrl: "/discover/old-bazaar"
  },
  {
    id: 3,
    title: "Kale Fortress Views",
    summary: "Climb to the ancient fortress for panoramic views of the entire city and Vardar River.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "History",
    linkUrl: "/discover/kale-fortress"
  },
  {
    id: 4,
    title: "Macedonia Square",
    summary: "Visit the heart of Skopje with its impressive monuments and fountains.",
    imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Landmarks",
    linkUrl: "/discover/macedonia-square"
  }
];

// Mock Content Grid - Recreation
export const mockRecreationContent: ContentGridResponse = [
  {
    id: 1,
    title: "Matka Canyon Adventure",
    summary: "Experience kayaking, hiking, and cave exploration in this stunning natural wonder.",
    imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Outdoor",
    linkUrl: "/recreation/matka-canyon"
  },
  {
    id: 2,
    title: "City Park Cycling",
    summary: "Rent bikes and explore Skopje's beautiful parks and riverside paths.",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Cycling",
    linkUrl: "/recreation/city-cycling"
  },
  {
    id: 3,
    title: "Swimming at City Beach",
    summary: "Cool off at Skopje's artificial beach and water sports center.",
    imageUrl: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Water Sports",
    linkUrl: "/recreation/city-beach"
  },
  {
    id: 4,
    title: "Vodno Mountain Hiking",
    summary: "Hike up Vodno Mountain for breathtaking views and visit the Millennium Cross.",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    category: "Hiking",
    linkUrl: "/recreation/vodno-hiking"
  }
];

// Mock Agenda
export const mockAgenda: AgendaResponse = [
  {
    id: 1,
    title: "Summer Festival Season",
    startDate: "2025-06-25T00:00:00Z",
    category: "Festival",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    isFree: true,
    linkUrl: "/events/summer-festivals"
  },
  {
    id: 2,
    title: "New Museum Exhibition Opens",
    startDate: "2025-06-30T10:00:00Z",
    category: "Culture",
    imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    isFree: false,
    linkUrl: "/events/museum-exhibition"
  }
];

// Mock data provider function
export const getMockData = (url: string): any => {
  if (url.includes('/api/hero-content')) {
    return mockHeroContent;
  }
  if (url.includes('/api/events/weekend')) {
    return mockWeekendEvents;
  }
  if (url.includes('/api/content-grid/discover')) {
    return mockDiscoverContent;
  }
  if (url.includes('/api/content-grid/recreation')) {
    return mockRecreationContent;
  }
  if (url.includes('/api/agenda')) {
    return mockAgenda;
  }
  return null;
};
