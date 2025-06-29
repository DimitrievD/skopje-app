// Mock API service for testing when backend is not available
const mockEvents = [
  {
    id: 1,
    title: "Skopje Jazz Festival",
    description: "Annual international jazz festival featuring world-renowned artists and local talent. Experience the best of jazz music in the heart of Skopje.",
    start_date: "2025-07-15",
    end_date: "2025-07-18",
    start_time: "19:00",
    end_time: "23:00",
    location: "National Opera and Ballet",
    address: "Bul. Goce Delčev 6, Skopje 1000",
    price: 25.00,
    currency: "EUR",
    website_url: "https://skopjejazz.mk",
    is_featured: true,
    latitude: 42.0051,
    longitude: 21.4294,
    category_id: 1,
    category_name: "Music",
    slug: "skopje-jazz-festival-2025",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  },
  {
    id: 2,
    title: "Old Bazaar Cultural Night",
    description: "Experience the magic of Skopje's historic Old Bazaar with traditional music, crafts demonstrations, and local cuisine tasting.",
    start_date: "2025-06-30",
    end_date: "2025-06-30",
    start_time: "18:00",
    end_time: "22:00",
    location: "Old Bazaar",
    address: "Čaršija, Skopje 1000",
    price: 0.00,
    currency: "EUR",
    website_url: undefined,
    is_featured: true,
    latitude: 42.0019,
    longitude: 21.4370,
    category_id: 2,
    category_name: "Culture",
    slug: "old-bazaar-cultural-night",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  },
  {
    id: 3,
    title: "Vodno Mountain Hiking Tour",
    description: "Guided hiking tour to the Millennium Cross with panoramic views of Skopje. Includes transportation and professional guide.",
    start_date: "2025-07-02",
    end_date: "2025-07-02",
    start_time: "08:00",
    end_time: "16:00",
    location: "Millennium Cross",
    address: "Vodno Mountain, Skopje",
    price: 15.00,
    currency: "EUR",
    website_url: "https://skopjetours.com",
    is_featured: true,
    latitude: 42.0086,
    longitude: 21.4069,
    category_id: 3,
    category_name: "Outdoor",
    slug: "vodno-mountain-hiking-tour",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  },
  {
    id: 4,
    title: "Summer Cinema Festival",
    description: "Outdoor cinema screenings in the beautiful City Park. Featuring international and local films under the stars.",
    start_date: "2025-07-05",
    end_date: "2025-07-12",
    start_time: "20:30",
    end_time: "23:00",
    location: "City Park",
    address: "Gradski Park, Skopje 1000",
    price: 8.00,
    currency: "EUR",
    website_url: undefined,
    is_featured: true,
    latitude: 42.0051,
    longitude: 21.4239,
    category_id: 4,
    category_name: "Entertainment",
    slug: "summer-cinema-festival",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  },
  {
    id: 5,
    title: "Skopje Food & Wine Festival",
    description: "Celebrate Macedonian and international cuisine with local restaurants, wineries, and food artisans.",
    start_date: "2025-07-08",
    end_date: "2025-07-10",
    start_time: "17:00",
    end_time: "23:00",
    location: "Macedonia Square",
    address: "Macedonia Square, Skopje",
    price: 12.00,
    currency: "EUR",
    website_url: "https://foodfestival.mk",
    is_featured: true,
    latitude: 42.0019,
    longitude: 21.4320,
    category_id: 5,
    category_name: "Food & Drink",
    slug: "skopje-food-wine-festival",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  },
  {
    id: 6,
    title: "Art Gallery Opening: Modern Macedonia",
    description: "Contemporary art exhibition showcasing works by emerging Macedonian artists.",
    start_date: "2025-06-28",
    end_date: "2025-08-28",
    start_time: "10:00",
    end_time: "18:00",
    location: "National Gallery",
    address: "Mito Hadzivasilev Jasmin bb, Skopje",
    price: 5.00,
    currency: "EUR",
    website_url: undefined,
    is_featured: true,
    latitude: 42.0019,
    longitude: 21.4320,
    category_id: 6,
    category_name: "Art",
    slug: "modern-macedonia-art-exhibition",
    is_active: true,
    created_at: "2025-06-27T10:00:00Z"
  }
];

export const mockApiService = {
  getEvents: () => Promise.resolve(mockEvents),
  getFeaturedEvents: (limit = 5) => Promise.resolve(mockEvents.filter(e => e.is_featured).slice(0, limit)),
  getWeekendEvents: () => {
    const now = new Date();
    const weekend = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return Promise.resolve(
      mockEvents.filter(e => {
        const eventDate = new Date(e.start_date);
        return eventDate >= now && eventDate <= weekend;
      })
    );
  },
  getEventById: (id: string | number) => {
    const event = mockEvents.find(e => e.id === parseInt(id.toString()));
    return Promise.resolve(event || null);
  }
};

export default mockApiService;
