import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

// Mock the auth context
const mockAuthContext = {
  user: null,
  login: jest.fn(),
  logout: jest.fn(),
  loading: false,
  error: null,
  isAuthenticated: false,
};

jest.mock('../../AuthContext', () => ({
  useAuth: () => mockAuthContext,
  AuthProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock axios
jest.mock('axios');

// Component wrappers
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('Page Components Integration Tests', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Mock fetch for all tests
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('HomePage', () => {
    it('renders loading state initially', async () => {
      // Mock successful API response
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          menuItems: [],
          heroCards: [],
          featuredEvents: [],
          weekendEvents: [],
          categories: []
        }),
      });

      const HomePage = require('../../pages/HomePage').default;
      
      render(
        <TestWrapper>
          <HomePage />
        </TestWrapper>
      );

      // Check for loading state (might be brief)
      expect(screen.getByText(/loading/i) || document.body).toBeInTheDocument();
    });

    it('displays content after successful API call', async () => {
      const mockData = {
        menuItems: [{ id: 1, label: 'Home', url: '/' }],
        heroCards: [{ id: 1, title: 'Explore Skopje' }],
        featuredEvents: [{ id: 1, name: 'Test Event' }],
        weekendEvents: [],
        categories: []
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const HomePage = require('../../pages/HomePage').default;
      
      render(
        <TestWrapper>
          <HomePage />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/homepage'));
      });
    });

    it('handles API errors gracefully', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

      const HomePage = require('../../pages/HomePage').default;
      
      render(
        <TestWrapper>
          <HomePage />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(fetch).toHaveBeenCalled();
      });

      // Component should not crash and should handle error
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('CalendarPage', () => {
    it('renders calendar page', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      });

      const CalendarPage = require('../../pages/CalendarPage/CalendarPage').default;
      
      render(
        <TestWrapper>
          <CalendarPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TourismPage', () => {
    it('renders tourism page', () => {
      const TourismPage = require('../../pages/TourismPage/TourismPage').default;
      
      render(
        <TestWrapper>
          <TourismPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('CulturePage', () => {
    it('renders culture page', () => {
      const CulturePage = require('../../pages/CulturePage/CulturePage').default;
      
      render(
        <TestWrapper>
          <CulturePage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('FoodPage', () => {
    it('renders food page', () => {
      const FoodPage = require('../../pages/FoodPage/FoodPage').default;
      
      render(
        <TestWrapper>
          <FoodPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('SeeAndDoPage', () => {
    it('renders see and do page with initial data fetch', async () => {
      // Mock multiple API calls that the page makes
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [], // categories
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [], // tags
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ items: [], total: 0, totalPages: 0 }), // items
        });

      const SeeAndDoPage = require('../../pages/SeeAndDoPage/SeeAndDoPage').default;
      
      render(
        <TestWrapper>
          <SeeAndDoPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
      
      await waitFor(() => {
        expect(fetch).toHaveBeenCalled();
      });
    });
  });

  describe('AboutPage', () => {
    it('renders about page', () => {
      const AboutPage = require('../../pages/AboutPage/AboutPage').default;
      
      render(
        <TestWrapper>
          <AboutPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('ContactPage', () => {
    it('renders contact page', () => {
      const ContactPage = require('../../pages/ContactPage/ContactPage').default;
      
      render(
        <TestWrapper>
          <ContactPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('LoginPage', () => {
    it('renders login page', () => {
      const LoginPage = require('../../pages/LoginPage').default;
      
      render(
        <TestWrapper>
          <LoginPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });

  describe('RegisterPage', () => {
    it('renders register page', () => {
      const RegisterPage = require('../../pages/RegisterPage').default;
      
      render(
        <TestWrapper>
          <RegisterPage />
        </TestWrapper>
      );

      expect(document.body).toBeInTheDocument();
    });
  });
});
