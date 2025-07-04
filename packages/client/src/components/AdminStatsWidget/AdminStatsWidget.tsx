import React, { useState, useEffect } from 'react';
import { BarChart3, Users, Activity, TrendingUp, Eye, Calendar } from 'lucide-react';
import { useAuth } from '../../AuthContext';
import { RoleGuard } from '../RoleGuard';
import styles from './AdminStatsWidget.module.css';

interface SiteStats {
    totalUsers: number;
    totalEvents: number;
    totalVisits: number;
    activeUsers: number;
    newUsersToday: number;
    popularPages: Array<{
        path: string;
        visits: number;
    }>;
}

const AdminStatsWidget: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<SiteStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (user && user.role === 'ADMIN') {
            fetchStats();
        }
    }, [user]);

    const fetchStats = async () => {
        try {
            setLoading(true);
            setError(null);
            
            // Mock data for now - replace with actual API call
            const mockStats: SiteStats = {
                totalUsers: 1247,
                totalEvents: 89,
                totalVisits: 15634,
                activeUsers: 23,
                newUsersToday: 7,
                popularPages: [
                    { path: '/events', visits: 3542 },
                    { path: '/calendar', visits: 2893 },
                    { path: '/map', visits: 2156 },
                    { path: '/see-and-do', visits: 1874 },
                    { path: '/culture', visits: 1234 }
                ]
            };

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            setStats(mockStats);
        } catch (err) {
            setError('Failed to load statistics');
            console.error('Error fetching stats:', err);
        } finally {
            setLoading(false);
        }
    };

    if (!user || user.role !== 'ADMIN') return null;

    return (
        <RoleGuard allowedRoles={['ADMIN']}>
            <div className={styles.widget}>
                <div className={styles.header}>
                    <div className={styles.headerContent}>
                        <BarChart3 className={styles.headerIcon} size={24} />
                        <div>
                            <h3 className={styles.title}>Site Analytics</h3>
                            <p className={styles.subtitle}>Real-time platform statistics</p>
                        </div>
                    </div>
                    <button 
                        onClick={fetchStats} 
                        className={styles.refreshButton}
                        disabled={loading}
                    >
                        <Activity size={16} />
                        Refresh
                    </button>
                </div>

                {loading && (
                    <div className={styles.loading}>
                        <div className={styles.spinner}></div>
                        <span>Loading statistics...</span>
                    </div>
                )}

                {error && (
                    <div className={styles.error}>
                        <span>{error}</span>
                        <button onClick={fetchStats} className={styles.retryButton}>
                            Retry
                        </button>
                    </div>
                )}

                {stats && !loading && (
                    <div className={styles.content}>
                        {/* Main stats grid */}
                        <div className={styles.statsGrid}>
                            <div className={styles.statCard}>
                                <div className={styles.statIcon}>
                                    <Users size={20} />
                                </div>
                                <div className={styles.statContent}>
                                    <span className={styles.statValue}>{stats.totalUsers.toLocaleString()}</span>
                                    <span className={styles.statLabel}>Total Users</span>
                                </div>
                            </div>

                            <div className={styles.statCard}>
                                <div className={styles.statIcon}>
                                    <Calendar size={20} />
                                </div>
                                <div className={styles.statContent}>
                                    <span className={styles.statValue}>{stats.totalEvents}</span>
                                    <span className={styles.statLabel}>Total Events</span>
                                </div>
                            </div>

                            <div className={styles.statCard}>
                                <div className={styles.statIcon}>
                                    <Eye size={20} />
                                </div>
                                <div className={styles.statContent}>
                                    <span className={styles.statValue}>{stats.totalVisits.toLocaleString()}</span>
                                    <span className={styles.statLabel}>Page Views</span>
                                </div>
                            </div>

                            <div className={styles.statCard}>
                                <div className={styles.statIcon}>
                                    <TrendingUp size={20} />
                                </div>
                                <div className={styles.statContent}>
                                    <span className={styles.statValue}>{stats.activeUsers}</span>
                                    <span className={styles.statLabel}>Active Now</span>
                                </div>
                            </div>
                        </div>

                        {/* New users today */}
                        <div className={styles.highlight}>
                            <div className={styles.highlightIcon}>
                                <Users size={16} />
                            </div>
                            <span className={styles.highlightText}>
                                <strong>{stats.newUsersToday}</strong> new users registered today
                            </span>
                        </div>

                        {/* Popular pages */}
                        <div className={styles.popularPages}>
                            <h4 className={styles.sectionTitle}>Popular Pages</h4>
                            <div className={styles.pagesList}>
                                {stats.popularPages.map((page, index) => (
                                    <div key={index} className={styles.pageItem}>
                                        <span className={styles.pagePath}>{page.path}</span>
                                        <span className={styles.pageVisits}>
                                            {page.visits.toLocaleString()} views
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick actions */}
                        <div className={styles.actions}>
                            <a href="/admin" className={styles.actionButton}>
                                <BarChart3 size={16} />
                                Full Dashboard
                            </a>
                            <a href="/admin/users" className={styles.actionButton}>
                                <Users size={16} />
                                User Management
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </RoleGuard>
    );
};

export default AdminStatsWidget;
