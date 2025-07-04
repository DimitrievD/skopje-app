import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, ChevronDown, LogOut, Shield, BookOpen, MapPin, BarChart3, Users } from 'lucide-react';
import { useAuth } from '../../AuthContext';
import styles from './UserMenu.module.css';

const UserMenu: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            setIsOpen(false);
            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const getDisplayName = () => {
        if (user?.firstName && user?.lastName) {
            return `${user.firstName} ${user.lastName}`;
        }
        if (user?.username) {
            return user.username;
        }
        return user?.email?.split('@')[0] || 'User';
    };

    const getInitials = () => {
        if (user?.firstName && user?.lastName) {
            return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
        }
        const name = getDisplayName();
        return name.length >= 2 ? name.substring(0, 2).toUpperCase() : name[0]?.toUpperCase() || 'U';
    };

    const getRoleColor = (role: string) => {
        switch (role?.toUpperCase()) {
            case 'ADMIN': return 'bg-red-100 text-red-800';
            case 'VENUE_OWNER': return 'bg-blue-100 text-blue-800';
            case 'WRITER': return 'bg-green-100 text-green-800';
            case 'CREATOR': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getRoleDisplayName = (role: string) => {
        switch (role?.toUpperCase()) {
            case 'VENUE_OWNER': return 'Venue Owner';
            case 'WRITER': return 'Writer';
            case 'CREATOR': return 'Creator';
            case 'ADMIN': return 'Admin';
            default: return 'User';
        }
    };

    // Role-based navigation items
    const getNavigationItems = () => {
        const items = [];

        // Admin items
        if (user?.role === 'ADMIN') {
            items.push(
                {
                    icon: Shield,
                    label: 'Admin Dashboard',
                    path: '/admin',
                    description: 'Manage users, analytics & content'
                },
                {
                    icon: Users,
                    label: 'User Management',
                    path: '/admin/users',
                    description: 'View and manage users'
                },
                {
                    icon: BarChart3,
                    label: 'Analytics',
                    path: '/admin/analytics',
                    description: 'Site analytics and statistics'
                }
            );
        }

        // Venue Owner items
        if (user?.role === 'VENUE_OWNER' || user?.role === 'ADMIN') {
            items.push({
                icon: MapPin,
                label: 'My Venue',
                path: '/my-venue',
                description: 'Manage your venue & events'
            });
        }

        // Writer/Creator items
        if (['WRITER', 'CREATOR', 'ADMIN'].includes(user?.role || '')) {
            items.push(
                {
                    icon: BookOpen,
                    label: 'Create Article',
                    path: '/create-article',
                    description: 'Write new articles'
                },
                {
                    icon: MapPin,
                    label: 'Create Event',
                    path: '/create-event',
                    description: 'Add new events'
                }
            );
        }

        return items;
    };

    if (!user) return null;

    return (
        <div className={styles.userMenu} ref={menuRef}>
            <button
                className={styles.userButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <div className={styles.userAvatar}>
                    {getInitials()}
                </div>
                <div className={styles.userInfo}>
                    <span className={styles.userName}>{getDisplayName()}</span>
                    <span className={`${styles.userRole} ${getRoleColor(user.role)}`}>
                        {getRoleDisplayName(user.role)}
                    </span>
                </div>
                <ChevronDown 
                    className={`${styles.chevron} ${isOpen ? styles.chevronUp : ''}`} 
                    size={16} 
                />
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>
                        <div className={styles.userAvatarLarge}>
                            {getInitials()}
                        </div>
                        <div className={styles.userDetails}>
                            <h3 className={styles.userNameLarge}>{getDisplayName()}</h3>
                            <p className={styles.userEmail}>{user.email}</p>
                            <span className={`${styles.userRoleBadge} ${getRoleColor(user.role)}`}>
                                {getRoleDisplayName(user.role)}
                            </span>
                        </div>
                    </div>

                    <div className={styles.dropdownDivider} />

                    {/* Profile Link */}
                    <div className={styles.dropdownSection}>
                        <Link
                            to="/profile"
                            className={styles.dropdownItem}
                            onClick={() => setIsOpen(false)}
                        >
                            <User size={16} />
                            <div>
                                <span>Profile Settings</span>
                                <small>Manage your account</small>
                            </div>
                        </Link>
                    </div>

                    {/* Role-based Navigation */}
                    {getNavigationItems().length > 0 && (
                        <>
                            <div className={styles.dropdownDivider} />
                            <div className={styles.dropdownSection}>
                                <div className={styles.sectionTitle}>Quick Actions</div>
                                {getNavigationItems().map((item, index) => (
                                    <Link
                                        key={index}
                                        to={item.path}
                                        className={styles.dropdownItem}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <item.icon size={16} />
                                        <div>
                                            <span>{item.label}</span>
                                            <small>{item.description}</small>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </>
                    )}

                    <div className={styles.dropdownDivider} />

                    {/* Logout */}
                    <div className={styles.dropdownSection}>
                        <button
                            className={`${styles.dropdownItem} ${styles.logoutItem}`}
                            onClick={handleLogout}
                        >
                            <LogOut size={16} />
                            <div>
                                <span>Sign Out</span>
                                <small>Log out of your account</small>
                            </div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserMenu;
