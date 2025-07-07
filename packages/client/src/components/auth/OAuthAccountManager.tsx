import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../AuthContext';
import config from '../../config';

interface OAuthAccount {
    id: number;
    provider: 'google' | 'facebook' | 'github';
    provider_account_id: string;
    created_at: string;
}

/**
 * OAuth Account Management Component
 * Allows users to view, connect, and disconnect OAuth accounts
 */
export const OAuthAccountManager: React.FC = () => {
    const { getOAuthAccounts, removeOAuthAccount } = useAuth();
    const [accounts, setAccounts] = useState<OAuthAccount[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    const loadOAuthAccounts = useCallback(async () => {
        try {
            setLoading(true);
            const accountsData = await getOAuthAccounts();
            setAccounts(accountsData);
            setError(null);
        } catch (err: any) {
            setError('Failed to load OAuth accounts');
            console.error('Error loading OAuth accounts:', err);
        } finally {
            setLoading(false);
        }
    }, [getOAuthAccounts]);

    useEffect(() => {
        loadOAuthAccounts();
    }, [loadOAuthAccounts]);

    const handleDisconnectAccount = async (provider: string) => {
        if (!window.confirm(`Are you sure you want to disconnect your ${provider} account?`)) {
            return;
        }

        try {
            await removeOAuthAccount(provider);
            setAccounts(accounts.filter(acc => acc.provider !== provider));
        } catch (err: any) {
            setError(`Failed to disconnect ${provider} account`);
            console.error('Error disconnecting account:', err);
        }
    };

    const handleConnectGoogle = () => {
        // Redirect to Google OAuth
        window.location.href = `${config.apiUrl}/auth/google`;
    };

    const getProviderIcon = (provider: string) => {
        switch (provider) {
            case 'google':
                return (
                    <svg className="h-6 w-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                );
            case 'facebook':
                return (
                    <svg className="h-6 w-6" fill="#1877F2" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                );
            default:
                return (
                    <div className="h-6 w-6 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">{provider.charAt(0).toUpperCase()}</span>
                    </div>
                );
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="bg-white shadow rounded-lg p-6">
                <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-16 bg-gray-200 rounded"></div>
                        <div className="h-16 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900">Connected Accounts</h3>
                <p className="mt-1 text-sm text-gray-600">
                    Manage your connected social media accounts
                </p>
            </div>

            {error && (
                <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-800">{error}</p>
                        </div>
                        <div className="ml-auto pl-3">
                            <button
                                onClick={() => setError(null)}
                                className="inline-flex text-red-400 hover:text-red-600"
                            >
                                <span className="sr-only">Dismiss</span>
                                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {/* Google Account */}
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                        {getProviderIcon('google')}
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">Google</p>
                            {accounts.find(acc => acc.provider === 'google') ? (
                                <p className="text-sm text-gray-500">
                                    Connected on {formatDate(accounts.find(acc => acc.provider === 'google')!.created_at)}
                                </p>
                            ) : (
                                <p className="text-sm text-gray-500">Not connected</p>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center">
                        {accounts.find(acc => acc.provider === 'google') ? (
                            <>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-3">
                                    Connected
                                </span>
                                <button
                                    onClick={() => handleDisconnectAccount('google')}
                                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                                >
                                    Disconnect
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={handleConnectGoogle}
                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Connect
                            </button>
                        )}
                    </div>
                </div>

                {/* Add more providers here as needed */}
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-md p-4">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-blue-800">
                            <strong>Security Note:</strong> Connected accounts allow you to sign in quickly and securely. 
                            You can disconnect them at any time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
