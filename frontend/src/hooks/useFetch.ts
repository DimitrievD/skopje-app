import { useState, useEffect } from 'react';
import { getMockData } from '../utils/mockData';

interface UseFetchResult<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

export function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Try to fetch from API first
        const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
        const fullUrl = url.startsWith('http') ? url : `${apiBaseUrl}${url}`;
        
        const response = await fetch(fullUrl);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        // If API fails, try to use mock data
        console.warn('API fetch failed, using mock data:', err);
        
        const mockData = getMockData(url);
        if (mockData && isMounted) {
          setData(mockData);
          setError(null);
        } else if (isMounted) {
          setError(err instanceof Error ? err : new Error('An unknown error occurred'));
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, isLoading, error };
}

export default useFetch;
