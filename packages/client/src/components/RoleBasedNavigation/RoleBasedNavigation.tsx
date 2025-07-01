import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, BookOpen, MapPin, BarChart3, Users, Shield } from 'lucide-react';
import { useAuth } from '../../AuthContext';
import { RoleGuard } from '../RoleGuard';
import styles from './RoleBasedNavigation.module.css';

interface NavigationItem {
    icon: React.ElementType;
    label: string;
    path: string;
    description: string;
    bgColor: string;
    roles: string[];
}

const navigationItems: NavigationItem[] = [
    {
        icon: Plus,
        label: 'Create Event',
        path: '/create-event',
        description: 'Add new events to the platform',
        bgColor: 'bg-blue-500',
        roles: ['CREATOR', 'ADMIN', 'WRITER']
    },
    {
        icon: MapPin,
        label: 'Create Venue',
        path: '/create-venue',
        description: 'Add new venues and locations',
        bgColor: 'bg-green-500',
        roles: ['VENUE_OWNER', 'ADMIN']
    },
    {
        icon: BookOpen,
        label: 'Write Article',
        path: '/create-article',
        description: 'Create articles and content',
        bgColor: 'bg-purple-500',
        roles: ['WRITER', 'ADMIN', 'CREATOR']
    },
    {
        icon: MapPin,
        label: 'My Venue',
        path: '/my-venue',
        description: 'Manage your venue and events',
        bgColor: 'bg-orange-500',
        roles: ['VENUE_OWNER', 'ADMIN']
    },
    {
        icon: Users,
        label: 'User Management',
        path: '/admin/users',
        description: 'Manage platform users',
        bgColor: 'bg-red-500',
        roles: ['ADMIN']
    },
    {
        icon: BarChart3,
        label: 'Analytics',
        path: '/admin/analytics',
        description: 'View site statistics and data',
        bgColor: 'bg-indigo-500',
        roles: ['ADMIN']
    },
    {
        icon: Shield,
        label: 'Admin Dashboard',
        path: '/admin',
        description: 'Complete admin control panel',
        bgColor: 'bg-gray-700',
        roles: ['ADMIN']
    }
];

const RoleBasedNavigation: React.FC = () => {
    const { user } = useAuth();

    if (!user) return null;

    const userNavigationItems = navigationItems.filter(item => 
        item.roles.includes(user.role)
    );

    if (userNavigationItems.length === 0) return null;

    return (
        <div className={styles.navigation}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Quick Actions</h2>
                    <p className={styles.subtitle}>
                        Manage your content and platform features
                    </p>
                </div>
                
                <div className={styles.grid}>
                    {userNavigationItems.map((item, index) => (
                        <RoleGuard key={index} allowedRoles={item.roles}>
                            <Link
                                to={item.path}
                                className={styles.card}
                            >
                                <div className={`${styles.iconContainer} ${item.bgColor}`}>
                                    <item.icon className={styles.icon} size={24} />
                                </div>
                                <div className={styles.content}>
                                    <h3 className={styles.cardTitle}>{item.label}</h3>
                                    <p className={styles.cardDescription}>{item.description}</p>
                                </div>
                                <div className={styles.arrow}>
                                    <svg 
                                        className={styles.arrowIcon} 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                    >
                                        <path 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            strokeWidth={2} 
                                            d="M9 5l7 7-7 7" 
                                        />
                                    </svg>
                                </div>
                            </Link>
                        </RoleGuard>
                    ))}
                </div>
                
                {user.role === 'ADMIN' && (
                    <div className={styles.adminBanner}>
                        <Shield className={styles.shieldIcon} size={20} />
                        <span>Administrator Access - Full Platform Control</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RoleBasedNavigation;
