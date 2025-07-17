import React, { useState, useEffect } from 'react';
import { healthService } from '../services/api';

interface HealthStatus {
  success: boolean;
  message?: string;
  timestamp?: string;
  version?: string;
  service?: string;
}

const JavaBackendHealthCheck: React.FC = () => {
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await healthService.checkHealth();
      setHealthStatus(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to Java backend');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    checkHealth();
  };

  if (loading) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
          <span className="text-blue-800">Checking Java backend connection...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-red-800 font-semibold">Java Backend Connection Failed</h3>
            <p className="text-red-600 text-sm mt-1">{error}</p>
            <p className="text-red-600 text-xs mt-2">
              Make sure the Java Spring Boot backend is running on port 8080
            </p>
          </div>
          <button
            onClick={handleRetry}
            className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (healthStatus?.success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-green-800 font-semibold flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Java Backend Connected
            </h3>
            <div className="text-green-600 text-sm mt-1">
              <p><strong>Message:</strong> {healthStatus.message}</p>
              <p><strong>Service:</strong> {healthStatus.service}</p>
              <p><strong>Version:</strong> {healthStatus.version}</p>
              <p><strong>Timestamp:</strong> {healthStatus.timestamp}</p>
            </div>
          </div>
          <button
            onClick={handleRetry}
            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-yellow-800 font-semibold">Unexpected Response</h3>
          <p className="text-yellow-600 text-sm mt-1">
            Backend responded but with unexpected format
          </p>
        </div>
        <button
          onClick={handleRetry}
          className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default JavaBackendHealthCheck;
