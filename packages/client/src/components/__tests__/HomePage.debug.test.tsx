/**
 * Frontend Component Debug Test
 * Tests React components and API connectivity
 * Run with: npm test -- --testNamePattern="debug" --verbose
 */

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';

// Mock the fetch API
global.fetch = jest.fn();

const mockHomepageData = {
  totalEvents: 5,
  featuredEvents: [
    {
      id: 1,
      name: 'Test Event',
      description: 'A test event',
      start_date: '2025-06-22',
      start_time: '18:00',
      location: 'Test Location',
      price: 0,
      currency: 'EUR',
      image_url: null
    }
  ],
  recentEvents: [],
  upcomingEvents: []
};

// Simple test component to verify React rendering
const TestComponent: React.FC = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    fetch('/api/homepage')
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch');
        return response.json();
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;
  if (!data) return <div>No data</div>;

  return (
    <div>
      <h1>Homepage Data Loaded</h1>
      <div data-testid="events-count">
        Events: {(data as any).featuredEvents?.length || 0}
      </div>
    </div>
  );
};

describe('Frontend Debug Tests', () => {
  beforeEach(() => {
    // Reset fetch mock before each test
    (fetch as jest.MockedFunction<typeof fetch>).mockClear();
  });

  test('React component renders loading state', () => {
    // Mock a pending fetch
    (fetch as jest.MockedFunction<typeof fetch>).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(<TestComponent />);
    
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('React component handles successful API response', async () => {
    // Mock successful fetch
    (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockHomepageData,
    } as Response);

    render(<TestComponent />);

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    // Check if homepage content is rendered
    expect(screen.getByText(/homepage data loaded/i)).toBeInTheDocument();
    expect(screen.getByTestId('events-count')).toHaveTextContent('Events: 1');
  });

  test('React component handles API error', async () => {
    // Mock failed fetch
    (fetch as jest.MockedFunction<typeof fetch>).mockRejectedValueOnce(
      new Error('Failed to fetch')
    );

    render(<TestComponent />);

    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText(/error: failed to fetch/i)).toBeInTheDocument();
    });
  });

  test('React component makes correct API call', async () => {
    // Mock successful fetch
    (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockHomepageData,
    } as Response);

    render(<TestComponent />);

    // Verify fetch was called with correct URL
    expect(fetch).toHaveBeenCalledWith('/api/homepage');
  });

  test('Empty data handling', async () => {
    const emptyData = {
      featuredEvents: []
    };

    (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: true,
      json: async () => emptyData,
    } as Response);

    render(<TestComponent />);

    await waitFor(() => {
      expect(screen.getByTestId('events-count')).toHaveTextContent('Events: 0');
    });
  });
});
