import React, { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../../config';
import styles from './AnalyticsDashboard.module.css';

interface AnalyticsData {
  eventTypes: Array<{ event_type: string; count: number }>;
  pageViews: Array<{ page: string; views: number }>;
  userActivity: Array<{ 
    date: string; 
    unique_users: number; 
    total_events: number; 
  }>;
  sessionStats: {
    avg_page_views: number;
    avg_events: number;
    avg_session_duration_minutes: number;
  };
}

const AnalyticsDashboard: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`${config.apiUrl}/track/analytics`, {
        params: { startDate, endDate },
        withCredentials: true
      });
      
      setData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch analytics data');
      console.error('Analytics fetch error:', err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await axios.get(`${config.apiUrl}/track/analytics`, {
          params: { startDate, endDate },
          withCredentials: true
        });
        
        setData(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch analytics data');
        console.error('Analytics fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [startDate, endDate]);

  const formatDuration = (minutes: number): string => {
    if (minutes < 1) return '< 1 min';
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);
    return `${hours}h ${remainingMinutes}m`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.loading}>
          Loading analytics data...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.error}>
          Error: {error}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.noData}>
          No analytics data available
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Analytics Dashboard</h1>
        <p>Track user behavior and site performance</p>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="startDate">Start Date</label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="endDate">End Date</label>
          <input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <button className={styles.refreshBtn} onClick={fetchAnalytics}>
          Refresh
        </button>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <h3>Session Statistics</h3>
          <ul className={styles.metricList}>
            <li>
              <span className={styles.metricLabel}>Avg. Page Views</span>
              <span className={styles.metricValue}>
                {data.sessionStats.avg_page_views?.toFixed(1) || '0'}
              </span>
            </li>
            <li>
              <span className={styles.metricLabel}>Avg. Events per Session</span>
              <span className={styles.metricValue}>
                {data.sessionStats.avg_events?.toFixed(1) || '0'}
              </span>
            </li>
            <li>
              <span className={styles.metricLabel}>Avg. Session Duration</span>
              <span className={styles.metricValue}>
                {formatDuration(data.sessionStats.avg_session_duration_minutes || 0)}
              </span>
            </li>
          </ul>
        </div>

        <div className={styles.metricCard}>
          <h3>Top Event Types</h3>
          {data.eventTypes.length > 0 ? (
            <ul className={styles.metricList}>
              {data.eventTypes.slice(0, 5).map((item, index) => (
                <li key={index}>
                  <span className={styles.metricLabel}>
                    {item.event_type.replace(/_/g, ' ')}
                  </span>
                  <span className={styles.metricValue}>{item.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.noData}>No events tracked</div>
          )}
        </div>
      </div>

      <div className={styles.chartContainer}>
        <h3>Daily User Activity</h3>
        {data.userActivity.length > 0 ? (
          <div className={styles.activityChart}>
            {data.userActivity.slice(0, 14).map((day, index) => (
              <div key={index} className={styles.activityDay}>
                <span className={styles.activityDate}>
                  {formatDate(day.date)}
                </span>
                <div className={styles.activityStats}>
                  <span>Users: {day.unique_users}</span>
                  <span>Events: {day.total_events}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.noData}>No activity data available</div>
        )}
      </div>

      <div className={styles.chartContainer}>
        <h3>Popular Pages</h3>
        {data.pageViews.length > 0 ? (
          <div>
            {data.pageViews.slice(0, 10).map((page, index) => (
              <div key={index} className={styles.pageViewItem}>
                <span className={styles.pageUrl}>{page.page || 'Unknown'}</span>
                <span className={styles.pageViews}>{page.views} views</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.noData}>No page view data available</div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
