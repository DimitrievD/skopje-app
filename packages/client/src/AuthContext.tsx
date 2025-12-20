import { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { authService } from './services/api';
import { canCreateEvents } from './utils/environment';
import { clearAuthData, extractErrorMessage } from './utils/sessionUtils';
import { User } from './types';

interface ApiError {
    response?: {
        data?: {
            message?: string;
            error?: string;
        };
    };
}

interface OAuthAccount {
    id: string;
    provider: string;
    // Add other OAuth account properties as needed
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
    // OAuth methods (placeholders for now)
    googleAuth: () => Promise<User>;
    getOAuthAccounts: () => Promise<OAuthAccount[]>;
    removeOAuthAccount: (provider: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export { AuthContext };

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on app start - for cookie-based sessions
    useEffect(() => {
        checkLoggedIn();
    }, []);

    const checkLoggedIn = async () => {
        try {
            // With cookie-based authentication, we don't need to check for tokens
            // The session cookie will be automatically sent with the request
            const response = await authService.getProfile();

            // Check if the response format matches Java backend
            if (response.success && response.data) {
                setUser(response.data);
            } else {
                // Handle potential fallback formats
                setUser(null);
            }
        } catch {
            // User not logged in or session expired - this is expected behavior
            setUser(null);
            // Clear any legacy authentication data
            clearAuthData();
        } finally {
            setLoading(false);
        }
    };

    const login = async (emailOrUsername: string, password: string): Promise<User> => {
        try {
            const response = await authService.login({
                email: emailOrUsername,
                password
            });

            // Handle Java backend response format
            let userData: User;
            if (response.success && response.data) {
                // Java backend format: { success: true, data: { user, token } }
                userData = response.data.user;

                // Store the JWT token if provided
                if (response.data.token) {
                    localStorage.setItem('auth_token', response.data.token);
                }
            } else {
                throw new Error('Invalid response format');
            }

            setUser(userData);
            return userData;
        } catch (error: unknown) {
            const errorMessage = extractErrorMessage(error);
            throw new Error(errorMessage);
        }
    };

    const register = async (email: string, password: string, firstName?: string, lastName?: string, username?: string): Promise<User> => {
        try {
            const response = await authService.register({
                email,
                password,
                firstName,
                lastName,
                username
            });

            // Handle Java backend response format
            let userData: User;
            if (response.success && response.data) {
                userData = response.data.user;

                // Store the JWT token if provided
                if (response.data.token) {
                    localStorage.setItem('auth_token', response.data.token);
                }
            } else {
                throw new Error('Invalid response format');
            }

            // Don't set user automatically since email verification might be required
            return userData;
        } catch (error: unknown) {
            const errorMessage = extractErrorMessage(error);
            throw new Error(errorMessage);
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await authService.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Clear user state regardless of API call success
            setUser(null);
            // Clear all authentication data
            clearAuthData();
        }
    };

    const refreshUser = async (): Promise<void> => {
        try {
            const response = await authService.getProfile();

            // Handle Java backend response format
            if (response.success && response.data) {
                setUser(response.data);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Failed to refresh user:', error);
            setUser(null);
            // Clear authentication data on refresh failure
            clearAuthData();
        }
    };

    // Placeholder OAuth methods - to be implemented with Java backend OAuth support
    const googleAuth = async (): Promise<User> => {
        try {
            // TODO: Implement with Java backend OAuth endpoints
            throw new Error('Google authentication not yet implemented with Java backend');
        } catch (error: unknown) {
            const apiError = error as ApiError;
            const errorMessage = apiError?.response?.data?.message || 'Google authentication failed';
            throw new Error(errorMessage);
        }
    };

    const getOAuthAccounts = async (): Promise<OAuthAccount[]> => {
        try {
            // TODO: Implement with Java backend OAuth endpoints
            return [];
        } catch (error: unknown) {
            console.error('Failed to get OAuth accounts:', error);
            throw new Error('Failed to retrieve OAuth accounts');
        }
    };

    const removeOAuthAccount = async (provider: string): Promise<void> => {
        try {
            // TODO: Implement with Java backend OAuth endpoints
            console.log('Remove OAuth account not yet implemented:', provider);
        } catch (error: unknown) {
            console.error('Failed to remove OAuth account:', error);
            throw new Error(`Failed to remove ${provider} account`);
        }
    };

    const canCreateEventsHelper = () => canCreateEvents(user?.role);

    const hasRole = (roles: string[]) => {
        return user ? roles.includes(user.role) : false;
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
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