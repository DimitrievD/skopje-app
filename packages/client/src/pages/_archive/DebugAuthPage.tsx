import { useState } from 'react';

interface TestResult {
  endpoint: string;
  method: string;
  status: number;
  statusText: string;
  ok: boolean;
  headers: Record<string, string>;
  data: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  error: string | null;
}

export default function DebugAuthPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);

  const testEndpoint = async (endpoint: string, method: string = 'GET', body?: unknown) => {
    try {
      setLoading(true);
      
      const token = localStorage.getItem('auth_token');
      console.log('Token:', token ? `${token.substring(0, 20)}...` : 'No token');
      
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        credentials: 'include'
      };

      if (body) {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(endpoint, options);
      
      const result = {
        endpoint,
        method,
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries()),
        data: null,
        error: null
      };

      try {
        result.data = await response.json();
      } catch {
        result.error = 'Failed to parse JSON response';
      }

      setResults(prev => [result, ...prev]);
      console.log('API Test Result:', result);
      
    } catch (error) {
      console.error('Error testing endpoint:', error);
      setResults(prev => [{
        endpoint,
        method,
        status: 0,
        statusText: 'Network Error',
        ok: false,
        headers: {},
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error'
      }, ...prev]);
    } finally {
      setLoading(false);
    }
  };

  const endpoints = [
    '/api/v1/health',
    '/api/locations/my-venue',
    '/api/events/my',
    '/api/admin/users',
    '/api/events',
    '/api/locations/venues'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">API Debug Tool</h1>
          <p className="text-gray-600">Test API endpoints and authentication</p>
        </div>

        {/* Token Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-2">Authentication</h2>
          <div className="text-sm text-gray-600">
            <p>Token: {localStorage.getItem('auth_token') ? '✅ Present' : '❌ Missing'}</p>
            {localStorage.getItem('auth_token') && (
              <p className="mt-1 font-mono text-xs break-all">
                {localStorage.getItem('auth_token')}
              </p>
            )}
          </div>
        </div>

        {/* Test Buttons */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Test Endpoints</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {endpoints.map(endpoint => (
              <button
                key={endpoint}
                onClick={() => testEndpoint(endpoint)}
                disabled={loading}
                className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                GET {endpoint}
              </button>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button
              onClick={() => setResults([])}
              className="px-3 py-2 text-sm bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Clear Results
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-sm border-l-4 p-4 ${
                result.ok 
                  ? 'border-green-400' 
                  : result.status === 401 
                    ? 'border-yellow-400'
                    : 'border-red-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm font-medium">
                    {result.method} {result.endpoint}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    result.ok 
                      ? 'bg-green-100 text-green-800'
                      : result.status === 401
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {result.status} {result.statusText}
                  </span>
                </div>
              </div>
              
              {result.error && (
                <div className="mb-2">
                  <span className="text-sm font-medium text-red-600">Error: </span>
                  <span className="text-sm text-red-600">{result.error}</span>
                </div>
              )}
              
              {result.data && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                    Response Data
                  </summary>
                  <pre className="mt-2 p-2 bg-gray-50 rounded text-xs overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </details>
              )}
              
              <details className="mt-2">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                  Headers
                </summary>
                <pre className="mt-2 p-2 bg-gray-50 rounded text-xs overflow-x-auto">
                  {JSON.stringify(result.headers, null, 2)}
                </pre>
              </details>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600">No results yet. Click a button above to test an endpoint.</p>
          </div>
        )}
      </div>
    </div>
  );
}
