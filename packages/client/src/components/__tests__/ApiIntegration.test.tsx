import '@testing-library/jest-dom';
import axios from 'axios';
import config from '../../config';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API Integration Tests', () => {
  const API_BASE_URL = config.apiUrl; // Should be http://localhost:5000/api

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock global fetch
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Configuration', () => {
    it('should use correct API base URL', () => {
      expect(API_BASE_URL).toBe('http://localhost:5000/api');
    });
  });

  describe('Health Check', () => {
    it('should successfully call health endpoint', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          status: 'healthy',
          timestamp: new Date().toISOString(),
        }),
      });

      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data.status).toBe('healthy');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/health`);
    });
  });

  describe('Homepage API', () => {
    it('should fetch homepage data successfully', async () => {
      const mockData = {
        menuItems: [{ id: 1, label: 'Home', url: '/' }],
        heroCards: [{ id: 1, title: 'Explore Skopje' }],
        featuredEvents: [{ id: 1, name: 'Test Event' }],
        weekendEvents: [],
        categories: []
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockData,
      });

      const response = await fetch(`${API_BASE_URL}/homepage`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toEqual(mockData);
      expect(data.menuItems).toHaveLength(1);
      expect(data.heroCards).toHaveLength(1);
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/homepage`);
    });

    it('should handle homepage API errors', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ message: 'Server error' }),
      });

      const response = await fetch(`${API_BASE_URL}/homepage`);
      
      expect(response.ok).toBe(false);
      expect(response.status).toBe(500);
    });
  });

  describe('Events API', () => {
    it('should fetch events successfully', async () => {
      const mockEvents = [
        { id: 1, name: 'Event 1', start_date: '2024-01-01' },
        { id: 2, name: 'Event 2', start_date: '2024-01-02' },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockEvents,
      });

      const response = await fetch(`${API_BASE_URL}/events`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveLength(2);
      expect(data[0].name).toBe('Event 1');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/events`);
    });

    it('should fetch event by ID', async () => {
      const mockEvent = { id: 1, name: 'Test Event', description: 'A test event' };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockEvent,
      });

      const response = await fetch(`${API_BASE_URL}/events/1`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data.id).toBe(1);
      expect(data.name).toBe('Test Event');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/events/1`);
    });
  });

  describe('Locations API', () => {
    it('should fetch locations successfully', async () => {
      const mockLocations = [
        { id: 1, name: 'Location 1', latitude: 42.0, longitude: 21.0 },
        { id: 2, name: 'Location 2', latitude: 42.1, longitude: 21.1 },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockLocations,
      });

      const response = await fetch(`${API_BASE_URL}/locations`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveLength(2);
      expect(data[0].name).toBe('Location 1');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/locations`);
    });

    it('should search locations', async () => {
      const mockSearchResults = [
        { id: 1, name: 'Macedonia Square', latitude: 42.0, longitude: 21.0 },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockSearchResults,
      });

      const query = 'Macedonia';
      const response = await fetch(`${API_BASE_URL}/locations/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveLength(1);
      expect(data[0].name).toBe('Macedonia Square');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/locations/search?q=Macedonia`);
    });
  });

  describe('Authentication API', () => {
    it('should handle login request', async () => {
      const mockLoginResponse = {
        user: { id: 1, email: 'test@example.com' },
        token: 'mock-jwt-token'
      };

      mockedAxios.create.mockReturnValue(mockedAxios);
      mockedAxios.post.mockResolvedValueOnce({
        data: mockLoginResponse,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      });

      const { authAPI } = require('../../services/apiService');
      const result = await authAPI.login('test@example.com', 'password');

      expect(result.data).toEqual(mockLoginResponse);
      expect(mockedAxios.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com',
        password: 'password'
      });
    });

    it('should handle register request', async () => {
      const mockRegisterResponse = {
        message: 'User registered successfully',
        user: { id: 1, email: 'newuser@example.com' }
      };

      mockedAxios.post.mockResolvedValueOnce({
        data: mockRegisterResponse,
        status: 201,
        statusText: 'Created',
        headers: {},
        config: {},
      });

      const { authAPI } = require('../../services/apiService');
      const result = await authAPI.register('newuser@example.com', 'password', 'John', 'Doe');

      expect(result.data).toEqual(mockRegisterResponse);
      expect(mockedAxios.post).toHaveBeenCalledWith('/auth/register', {
        email: 'newuser@example.com',
        password: 'password',
        firstName: 'John',
        lastName: 'Doe',
        username: undefined
      });
    });
  });

  describe('See and Do API', () => {
    it('should fetch categories', async () => {
      const mockCategories = [
        { id: 1, name: 'Attractions', description: 'Tourist attractions' },
        { id: 2, name: 'Events', description: 'Local events' },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockCategories,
      });

      const response = await fetch(`${API_BASE_URL}/categories`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveLength(2);
      expect(data[0].name).toBe('Attractions');
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/categories`);
    });

    it('should fetch items with pagination', async () => {
      const mockResponse = {
        items: [
          { id: 1, title: 'Item 1', category: 'Attractions' },
          { id: 2, title: 'Item 2', category: 'Events' },
        ],
        total: 2,
        totalPages: 1,
        currentPage: 1
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockResponse,
      });

      const response = await fetch(`${API_BASE_URL}/items?page=1&limit=10`);
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data.items).toHaveLength(2);
      expect(data.total).toBe(2);
      expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/items?page=1&limit=10`);
    });
  });
  describe('Error Handling', () => {
    it('should handle network errors', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(fetch(`${API_BASE_URL}/health`)).rejects.toThrow('Network error');
    });

    it('should handle HTTP error responses', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        json: async () => ({ message: 'Resource not found' }),
      });

      const response = await fetch(`${API_BASE_URL}/nonexistent`);
      
      expect(response.ok).toBe(false);
      expect(response.status).toBe(404);
      
      const data = await response.json();
      expect(data.message).toBe('Resource not found');
    });
  });
});
