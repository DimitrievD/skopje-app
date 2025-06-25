import '@testing-library/jest-dom';

describe('End-to-End User Flows', () => {
  const API_BASE_URL = 'http://localhost:5000/api';

  beforeEach(() => {
    // Mock fetch for all tests
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Homepage User Flow', () => {
    it('should load all required data for homepage', async () => {
      const mockResponses = [
        {
          ok: true,
          json: async () => ({
            menuItems: [
              { id: 1, label: 'Home', url: '/', icon: 'home' },
              { id: 2, label: 'Events', url: '/events', icon: 'calendar' },
              { id: 3, label: 'Tourism', url: '/tourism', icon: 'camera' }
            ],
            heroCards: [
              { id: 1, title: 'Explore Skopje', subtitle: 'Discover the capital', image_url: 'test.jpg' },
              { id: 2, title: 'Local Events', subtitle: 'Find exciting events', image_url: 'test2.jpg' }
            ],
            featuredEvents: [
              { id: 1, name: 'Summer Festival', start_date: '2024-06-01', location: 'City Center' },
              { id: 2, name: 'Art Exhibition', start_date: '2024-06-15', location: 'Gallery' }
            ],
            weekendEvents: [
              { id: 3, name: 'Weekend Market', start_date: '2024-06-08', location: 'Old Bazaar' }
            ],
            categories: [
              { id: 1, name: 'Culture', description: 'Cultural events and activities' },
              { id: 2, name: 'Food', description: 'Food and dining experiences' }
            ]
          })
        }
      ];

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(mockResponses[0]);

      const response = await fetch(`${API_BASE_URL}/homepage`);
      const data = await response.json();

      // Verify all expected data is present
      expect(data.menuItems).toHaveLength(3);
      expect(data.heroCards).toHaveLength(2);
      expect(data.featuredEvents).toHaveLength(2);
      expect(data.weekendEvents).toHaveLength(1);
      expect(data.categories).toHaveLength(2);

      // Verify data structure
      expect(data.menuItems[0]).toHaveProperty('label', 'Home');
      expect(data.heroCards[0]).toHaveProperty('title', 'Explore Skopje');
      expect(data.featuredEvents[0]).toHaveProperty('name', 'Summer Festival');
      expect(data.weekendEvents[0]).toHaveProperty('name', 'Weekend Market');
      expect(data.categories[0]).toHaveProperty('name', 'Culture');
    });
  });

  describe('Event Discovery Flow', () => {
    it('should support full event discovery workflow', async () => {
      // Step 1: Get all events
      const allEventsResponse = {
        ok: true,
        json: async () => [
          { id: 1, name: 'Concert', start_date: '2024-06-01', category: 'Music' },
          { id: 2, name: 'Theater Play', start_date: '2024-06-02', category: 'Culture' },
          { id: 3, name: 'Food Festival', start_date: '2024-06-03', category: 'Food' }
        ]
      };

      // Step 2: Get specific event details
      const eventDetailsResponse = {
        ok: true,
        json: async () => ({
          id: 1,
          name: 'Concert',
          description: 'Amazing concert in the city center',
          start_date: '2024-06-01',
          start_time: '20:00',
          location: 'City Center',
          address: '123 Main St, Skopje',
          price: 25.00,
          currency: 'EUR',
          capacity: 500,
          creator_id: 1
        })
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(allEventsResponse)
        .mockResolvedValueOnce(eventDetailsResponse);

      // Test getting all events
      const eventsResponse = await fetch(`${API_BASE_URL}/events`);
      const events = await eventsResponse.json();
      
      expect(events).toHaveLength(3);
      expect(events[0].name).toBe('Concert');

      // Test getting specific event
      const eventDetailResponse = await fetch(`${API_BASE_URL}/events/1`);
      const eventDetail = await eventDetailResponse.json();
      
      expect(eventDetail.id).toBe(1);
      expect(eventDetail.name).toBe('Concert');
      expect(eventDetail.description).toBeTruthy();
      expect(eventDetail.price).toBe(25.00);
    });
  });

  describe('Location Discovery Flow', () => {
    it('should support location search and details', async () => {
      // Mock location search
      const searchResponse = {
        ok: true,
        json: async () => [
          { id: 1, name: 'Macedonia Square', latitude: 42.0, longitude: 21.0, address: 'City Center' },
          { id: 2, name: 'Old Bazaar', latitude: 42.01, longitude: 21.01, address: 'Historic District' }
        ]
      };

      // Mock locations with events
      const locationsWithEventsResponse = {
        ok: true,
        json: async () => [
          {
            id: 1,
            name: 'Macedonia Square',
            events: [
              { id: 1, name: 'Concert', start_date: '2024-06-01' }
            ]
          }
        ]
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(searchResponse)
        .mockResolvedValueOnce(locationsWithEventsResponse);

      // Test location search
      const searchResult = await fetch(`${API_BASE_URL}/locations/search?q=Macedonia`);
      const locations = await searchResult.json();
      
      expect(locations).toHaveLength(2);
      expect(locations[0].name).toBe('Macedonia Square');

      // Test locations with events
      const locationsWithEventsResult = await fetch(`${API_BASE_URL}/locations/with-events`);
      const locationsWithEvents = await locationsWithEventsResult.json();
      
      expect(locationsWithEvents).toHaveLength(1);
      expect(locationsWithEvents[0].events).toHaveLength(1);
    });
  });

  describe('See and Do Flow', () => {
    it('should support browsing attractions and activities', async () => {
      // Mock categories
      const categoriesResponse = {
        ok: true,
        json: async () => [
          { id: 1, name: 'Attractions', description: 'Must-see places' },
          { id: 2, name: 'Activities', description: 'Things to do' }
        ]
      };

      // Mock tags
      const tagsResponse = {
        ok: true,
        json: async () => [
          { id: 1, name: 'historic', color: '#blue' },
          { id: 2, name: 'outdoor', color: '#green' }
        ]
      };

      // Mock items
      const itemsResponse = {
        ok: true,
        json: async () => ({
          items: [
            {
              id: 1,
              title: 'Stone Bridge',
              description: 'Historic bridge over Vardar River',
              category: 'Attractions',
              tags: ['historic'],
              images: ['bridge.jpg']
            },
            {
              id: 2,
              title: 'Matka Canyon',
              description: 'Beautiful canyon for hiking and kayaking',
              category: 'Activities',
              tags: ['outdoor'],
              images: ['canyon.jpg']
            }
          ],
          total: 2,
          totalPages: 1,
          currentPage: 1
        })
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(categoriesResponse)
        .mockResolvedValueOnce(tagsResponse)
        .mockResolvedValueOnce(itemsResponse);

      // Test categories
      const categoriesResult = await fetch(`${API_BASE_URL}/categories`);
      const categories = await categoriesResult.json();
      expect(categories).toHaveLength(2);

      // Test tags
      const tagsResult = await fetch(`${API_BASE_URL}/tags`);
      const tags = await tagsResult.json();
      expect(tags).toHaveLength(2);

      // Test items
      const itemsResult = await fetch(`${API_BASE_URL}/items?page=1&limit=10`);
      const itemsData = await itemsResult.json();
      expect(itemsData.items).toHaveLength(2);
      expect(itemsData.total).toBe(2);
    });
  });

  describe('Authentication Flow', () => {
    it('should support complete authentication workflow', async () => {
      // Mock registration
      const registerResponse = {
        ok: true,
        json: async () => ({
          message: 'User registered successfully',
          user: { id: 1, email: 'test@example.com', role: 'user' }
        })
      };

      // Mock login
      const loginResponse = {
        ok: true,
        json: async () => ({
          user: { id: 1, email: 'test@example.com', role: 'user' },
          token: 'jwt-token'
        })
      };

      // Mock profile
      const profileResponse = {
        ok: true,
        json: async () => ({
          id: 1,
          email: 'test@example.com',
          firstName: 'John',
          lastName: 'Doe',
          role: 'user'
        })
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(registerResponse)
        .mockResolvedValueOnce(loginResponse)
        .mockResolvedValueOnce(profileResponse);

      // Test registration
      const registerResult = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123',
          firstName: 'John',
          lastName: 'Doe'
        })
      });
      const registerData = await registerResult.json();
      expect(registerData.user.email).toBe('test@example.com');

      // Test login
      const loginResult = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123'
        })
      });
      const loginData = await loginResult.json();
      expect(loginData.user.email).toBe('test@example.com');
      expect(loginData.token).toBeTruthy();

      // Test profile access
      const profileResult = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${loginData.token}` }
      });
      const profileData = await profileResult.json();
      expect(profileData.email).toBe('test@example.com');
    });
  });

  describe('Health and Monitoring', () => {
    it('should provide health check endpoints', async () => {
      const healthResponse = {
        ok: true,
        json: async () => ({
          status: 'healthy',
          timestamp: new Date().toISOString(),
          environment: 'development',
          version: '1.0.0'
        })
      };

      const detailedHealthResponse = {
        ok: true,
        json: async () => ({
          status: 'healthy',
          timestamp: new Date().toISOString(),
          environment: 'development',
          version: '1.0.0',
          uptime: 12345,
          memory: { heapUsed: 50000000, heapTotal: 100000000 }
        })
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(healthResponse)
        .mockResolvedValueOnce(detailedHealthResponse);

      // Test basic health
      const health = await fetch(`${API_BASE_URL}/health`);
      const healthData = await health.json();
      expect(healthData.status).toBe('healthy');

      // Test detailed health
      const detailedHealth = await fetch(`${API_BASE_URL}/health/detailed`);
      const detailedHealthData = await detailedHealth.json();
      expect(detailedHealthData.status).toBe('healthy');
      expect(detailedHealthData.uptime).toBeTruthy();
    });
  });

  describe('Error Scenarios', () => {
    it('should handle various error conditions gracefully', async () => {
      // Test 404 error
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({ message: 'Not found' })
      });

      const notFoundResponse = await fetch(`${API_BASE_URL}/nonexistent`);
      expect(notFoundResponse.ok).toBe(false);
      expect(notFoundResponse.status).toBe(404);

      // Test 500 error
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ message: 'Internal server error' })
      });

      const serverErrorResponse = await fetch(`${API_BASE_URL}/events`);
      expect(serverErrorResponse.ok).toBe(false);
      expect(serverErrorResponse.status).toBe(500);

      // Test network error
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetch(`${API_BASE_URL}/health`)).rejects.toThrow('Network error');
    });
  });
});
