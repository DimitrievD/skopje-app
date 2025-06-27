import config from '../config';

/**
 * Test utilities for API testing and component testing
 * This file makes it easy to add new tests when features are created
 */

// API Configuration
export const API_CONFIG = {
  baseUrl: config.apiUrl,
  timeout: 10000,
};

// Mock Data Generators
export const mockGenerators = {
  // Generate mock user
  user: (overrides = {}) => ({
    id: 1,
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock event
  event: (overrides = {}) => ({
    id: 1,
    title: 'Test Event',
    description: 'A test event description',
    start_date: '2024-06-01',
    end_date: '2024-06-01',
    start_time: '20:00',
    end_time: '22:00',
    location: 'Test Location',
    address: '123 Test St, Skopje',
    price: 25.00,
    currency: 'EUR',
    capacity: 100,
    is_featured: false,
    status: 'active',
    creator_id: 1,
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock location
  location: (overrides = {}) => ({
    id: 1,
    name: 'Test Location',
    latitude: 42.0,
    longitude: 21.0,
    address: '123 Test St, Skopje',
    description: 'A test location',
    category: 'general',
    is_permanent: true,
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock category
  category: (overrides = {}) => ({
    id: 1,
    name: 'Test Category',
    description: 'A test category',
    icon: 'test-icon',
    color: '#007bff',
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock menu item
  menuItem: (overrides = {}) => ({
    id: 1,
    label: 'Test Menu',
    url: '/test',
    icon: 'test-icon',
    parent_id: null,
    order_index: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock hero card
  heroCard: (overrides = {}) => ({
    id: 1,
    title: 'Test Hero Card',
    subtitle: 'Test subtitle',
    link: '/test',
    image_url: 'test-image.jpg',
    background_color: '#007bff',
    order_index: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock article
  article: (overrides = {}) => ({
    id: 1,
    title: 'Test Article',
    slug: 'test-article',
    excerpt: 'Test article excerpt',
    content: 'Test article content',
    imageUrl: 'test-image.jpg',
    author_id: 1,
    is_featured: false,
    is_published: true,
    created_at: new Date().toISOString(),
    ...overrides,
  }),

  // Generate mock see-and-do item
  seeAndDoItem: (overrides = {}) => ({
    id: 1,
    title: 'Test Attraction',
    slug: 'test-attraction',
    description: 'A test attraction',
    content: 'Detailed content about the attraction',
    category: 'Attractions',
    tags: ['historic', 'popular'],
    images: ['image1.jpg', 'image2.jpg'],
    location: 'Test Location',
    address: '123 Test St',
    latitude: 42.0,
    longitude: 21.0,
    price_range: '€€',
    opening_hours: '9:00-17:00',
    contact_info: '+389 12 345 678',
    website: 'https://test.com',
    is_featured: false,
    status: 'published',
    created_at: new Date().toISOString(),
    ...overrides,
  }),
};

// API Response Generators
export const responseGenerators = {
  // Homepage data response
  homepage: () => ({
    menuItems: [
      mockGenerators.menuItem({ id: 1, label: 'Home', url: '/' }),
      mockGenerators.menuItem({ id: 2, label: 'Events', url: '/events' }),
      mockGenerators.menuItem({ id: 3, label: 'Tourism', url: '/tourism' }),
    ],
    heroCards: [
      mockGenerators.heroCard({ id: 1, title: 'Explore Skopje' }),
      mockGenerators.heroCard({ id: 2, title: 'Local Events' }),
    ],
    featuredEvents: [
      mockGenerators.event({ id: 1, title: 'Summer Festival', is_featured: true }),
      mockGenerators.event({ id: 2, title: 'Art Exhibition', is_featured: true }),
    ],
    weekendEvents: [
      mockGenerators.event({ id: 3, title: 'Weekend Market' }),
    ],
    categories: [
      mockGenerators.category({ id: 1, name: 'Culture' }),
      mockGenerators.category({ id: 2, name: 'Food' }),
    ],
  }),

  // Events list response
  events: (count = 3) => 
    Array.from({ length: count }, (_, i) => 
      mockGenerators.event({ id: i + 1, title: `Event ${i + 1}` })
    ),

  // Locations list response
  locations: (count = 3) =>
    Array.from({ length: count }, (_, i) =>
      mockGenerators.location({ id: i + 1, name: `Location ${i + 1}` })
    ),

  // See and do items response
  seeAndDoItems: (count = 3) => ({
    items: Array.from({ length: count }, (_, i) =>
      mockGenerators.seeAndDoItem({ id: i + 1, title: `Item ${i + 1}` })
    ),
    total: count,
    totalPages: Math.ceil(count / 10),
    currentPage: 1,
  }),

  // Authentication responses
  auth: {
    login: (user = mockGenerators.user()) => ({
      user,
      token: 'mock-jwt-token',
    }),
    register: (user = mockGenerators.user()) => ({
      message: 'User registered successfully',
      user,
    }),
    profile: (user = mockGenerators.user()) => user,
  },

  // Health check response
  health: () => ({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: 'test',
    version: '1.0.0',
  }),

  // Error responses
  errors: {
    notFound: () => ({ message: 'Resource not found' }),
    serverError: () => ({ message: 'Internal server error' }),
    unauthorized: () => ({ message: 'Unauthorized' }),
    forbidden: () => ({ message: 'Forbidden' }),
    validation: (errors: string[]) => ({ 
      message: 'Validation failed', 
      errors 
    }),
  },
};

// Mock Fetch Helper
export const mockFetch = (responses: Array<{ ok?: boolean; status?: number; data: any }>) => {
  const mockResponses = responses.map(({ ok = true, status = 200, data }) => ({
    ok,
    status,
    json: async () => data,
  }));

  let callCount = 0;
  (global.fetch as jest.Mock) = jest.fn(() => {
    const response = mockResponses[callCount] || mockResponses[mockResponses.length - 1];
    callCount++;
    return Promise.resolve(response);
  });
};

// Test API Endpoints
export const testEndpoints = {
  // Homepage endpoints
  homepage: `${API_CONFIG.baseUrl}/homepage`,
  homepageMenu: `${API_CONFIG.baseUrl}/homepage/menu`,
  homepageHeroCards: `${API_CONFIG.baseUrl}/homepage/hero-cards`,
  homepageFeaturedEvents: `${API_CONFIG.baseUrl}/homepage/featured-events`,
  homepageWeekendEvents: `${API_CONFIG.baseUrl}/homepage/weekend-events`,

  // Authentication endpoints
  authLogin: `${API_CONFIG.baseUrl}/auth/login`,
  authRegister: `${API_CONFIG.baseUrl}/auth/register`,
  authProfile: `${API_CONFIG.baseUrl}/auth/me`,
  authLogout: `${API_CONFIG.baseUrl}/auth/logout`,

  // Events endpoints
  events: `${API_CONFIG.baseUrl}/events`,
  eventById: (id: number) => `${API_CONFIG.baseUrl}/events/${id}`,
  myEvents: `${API_CONFIG.baseUrl}/events/my`,

  // Locations endpoints
  locations: `${API_CONFIG.baseUrl}/locations`,
  locationsWithEvents: `${API_CONFIG.baseUrl}/locations/with-events`,
  locationsSearch: (query: string) => `${API_CONFIG.baseUrl}/locations/search?q=${encodeURIComponent(query)}`,

  // See and do endpoints
  categories: `${API_CONFIG.baseUrl}/categories`,
  tags: `${API_CONFIG.baseUrl}/tags`,
  items: (params = '') => `${API_CONFIG.baseUrl}/items${params}`,
  itemBySlug: (slug: string) => `${API_CONFIG.baseUrl}/items/${slug}`,

  // Articles endpoints
  articles: `${API_CONFIG.baseUrl}/articles`,
  articleBySlug: (slug: string) => `${API_CONFIG.baseUrl}/articles/${slug}`,

  // Health endpoints
  health: `${API_CONFIG.baseUrl}/health`,
  healthDetailed: `${API_CONFIG.baseUrl}/health/detailed`,
};

// Test Helper Functions
export const testHelpers = {
  // Wait for async operations
  waitFor: (ms: number) => new Promise(resolve => setTimeout(resolve, ms)),

  // Create test request options
  createRequestOptions: (method = 'GET', body?: any, headers = {}) => ({
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...(body && { body: JSON.stringify(body) }),
  }),

  // Assert API call was made correctly
  assertApiCall: (mockFetch: jest.Mock, expectedUrl: string, expectedOptions?: any) => {
    expect(mockFetch).toHaveBeenCalledWith(expectedUrl, expectedOptions);
  },

  // Assert response structure
  assertResponseStructure: (response: any, expectedKeys: string[]) => {
    expectedKeys.forEach(key => {
      expect(response).toHaveProperty(key);
    });
  },
};

// Component Test Helpers
export const componentHelpers = {
  // Mock router for component tests
  createRouterMock: () => ({
    navigate: jest.fn(),
    location: { pathname: '/', search: '', hash: '', state: null },
  }),

  // Mock auth context
  createAuthMock: (user = null, isAuthenticated = false) => ({
    user,
    isAuthenticated,
    login: jest.fn(),
    logout: jest.fn(),
    loading: false,
    error: null,
  }),
};

// Feature Test Templates
export const featureTestTemplates = {
  // Template for testing a new page component
  createPageTest: (pageName: string, Component: React.ComponentType) => `
describe('${pageName}', () => {
  it('renders without crashing', () => {
    render(<${Component.name} />);
    expect(document.body).toBeInTheDocument();
  });

  it('displays loading state initially', () => {
    render(<${Component.name} />);
    // Add specific loading state assertions
  });

  it('handles API data successfully', async () => {
    // Mock API responses
    mockFetch([{ data: responseGenerators.homepage() }]);
    
    render(<${Component.name} />);
    
    await waitFor(() => {
      // Add assertions for successful data display
    });
  });

  it('handles API errors gracefully', async () => {
    mockFetch([{ ok: false, status: 500, data: responseGenerators.errors.serverError() }]);
    
    render(<${Component.name} />);
    
    // Add error handling assertions
  });
});`,

  // Template for testing a new API endpoint
  createApiTest: (endpointName: string, endpoint: string) => `
describe('${endpointName} API', () => {
  it('should fetch data successfully', async () => {
    const mockData = /* Generate appropriate mock data */;
    mockFetch([{ data: mockData }]);

    const response = await fetch('${endpoint}');
    const data = await response.json();

    expect(response.ok).toBe(true);
    expect(data).toEqual(mockData);
  });

  it('should handle errors properly', async () => {
    mockFetch([{ ok: false, status: 500, data: responseGenerators.errors.serverError() }]);

    const response = await fetch('${endpoint}');

    expect(response.ok).toBe(false);
    expect(response.status).toBe(500);
  });
});`,
};

const testUtils = {
  API_CONFIG,
  mockGenerators,
  responseGenerators,
  mockFetch,
  testEndpoints,
  testHelpers,
  componentHelpers,
  featureTestTemplates,
};

export default testUtils;
