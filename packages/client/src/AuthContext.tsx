import { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { authAPI } from './services/apiService';
import { canCreateEvents } from './utils/environment';

interface User {
    id: number;
    email: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    role: string;
    created_at?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (emailOrUsername: string, password: string) => Promise<User>;
    register: (email: string, password: string, firstName?: string, lastName?: string, username?: string) => Promise<User>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
    setUser: (user: User | null) => void;
    canCreateEvents: () => boolean;
    hasRole: (roles: string[]) => boolean;
    // OAuth methods
    googleAuth: (token: string) => Promise<User>;
    getOAuthAccounts: () => Promise<any[]>;
    removeOAuthAccount: (provider: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on app start
    useEffect(() => {
        checkLoggedIn();
    }, []);    const checkLoggedIn = async () => {
        try {
            const response = await authAPI.getProfile();
            // API v1 returns { success: true, data: user }
            setUser(response.data.data);
        } catch (error) {
            // User not logged in - this is expected behavior, don't log as error
            setUser(null);
        } finally {
            setLoading(false);
        }
    };    const login = async (emailOrUsername: string, password: string): Promise<User> => {
        try {
            const response = await authAPI.login(emailOrUsername, password);
            // API v1 returns { success: true, data: { user, token } }
            const userData = response.data.data.user;
            setUser(userData);
            return userData;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'Login failed';
            throw new Error(errorMessage);
        }
    };

    const register = async (email: string, password: string, firstName?: string, lastName?: string, username?: string): Promise<User> => {
        try {
            const response = await authAPI.register(email, password, firstName, lastName, username);
            // API v1 returns { success: true, data: { user, message } }
            const userData = response.data.data.user;
            // Don't set user automatically since email verification is required
            return userData;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'Registration failed';
            throw new Error(errorMessage);
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await authAPI.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setUser(null);
        }
    };

    const refreshUser = async (): Promise<void> => {
        try {
            const response = await authAPI.getProfile();
            // API v1 returns { success: true, data: user }
            setUser(response.data.data);
        } catch (error) {
            console.error('Failed to refresh user:', error);
            setUser(null);
        }
    };

    const googleAuth = async (token: string): Promise<User> => {
        try {
            const response = await authAPI.googleAuth(token);
            const userData = response.data;
            setUser(userData);
            return userData;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'Google authentication failed';
            throw new Error(errorMessage);
        }
    };

    const getOAuthAccounts = async (): Promise<any[]> => {
        try {
            const response = await authAPI.getOAuthAccounts();
            return response.data;
        } catch (error: any) {
            console.error('Failed to get OAuth accounts:', error);
            throw new Error('Failed to retrieve OAuth accounts');
        }
    };

    const removeOAuthAccount = async (provider: string): Promise<void> => {
        try {
            await authAPI.removeOAuthAccount(provider);
        } catch (error: any) {
            console.error('Failed to remove OAuth account:', error);
            throw new Error(`Failed to remove ${provider} account`);
        }
    };

    const canCreateEventsHelper = () => canCreateEvents(user?.role);

    const hasRole = (roles: string[]) => {
        return user ? roles.includes(user.role) : false;
    };

    return (        <AuthContext.Provider value={{ 
            user, 
            loading,            login, 
            register, 
            logout, 
            refreshUser,
            setUser,
            canCreateEvents: canCreateEventsHelper,
            hasRole,
            googleAuth,
            getOAuthAccounts,
            removeOAuthAccount
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};