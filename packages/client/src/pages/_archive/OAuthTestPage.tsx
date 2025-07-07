import React, { useState } from 'react';
import { GoogleAuthButton } from '../../components/auth/GoogleAuth';
import { OAuthAccountManager } from '../../components/auth/OAuthAccountManager';
import { useAuth } from '../../AuthContext';

/**
 * OAuth Test Page - For testing Google OAuth functionality
 */
const OAuthTestPage: React.FC = () => {
    const { user, logout } = useAuth();
    const [message, setMessage] = useState<string>('');

    const handleGoogleSuccess = (userData: any) => {
        setMessage(`✅ Google OAuth Success! Welcome ${userData.email || userData.first_name || 'User'}`);
    };

    const handleGoogleError = (error: string) => {
        setMessage(`❌ Google OAuth Error: ${error}`);
    };

    const handleLogout = async () => {
        try {
            await logout();
            setMessage('✅ Logged out successfully');
        } catch (error) {
            setMessage('❌ Logout failed');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Google OAuth 2.0 Test Page
                    </h1>
                    <p className="text-gray-600">
                        Test your Google OAuth implementation here
                    </p>
                </div>

                {/* Status Message */}
                {message && (
                    <div className={`mb-6 p-4 rounded-md ${
                        message.includes('❌') 
                            ? 'bg-red-50 border border-red-200 text-red-800' 
                            : 'bg-green-50 border border-green-200 text-green-800'
                    }`}>
                        <p className="font-medium">{message}</p>
                    </div>
                )}

                {/* Current User Status */}
                <div className="bg-white shadow rounded-lg p-6 mb-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Current Authentication Status</h2>
                    {user ? (
                        <div className="space-y-2">
                            <p><strong>Logged in as:</strong> {user.email}</p>
                            <p><strong>Role:</strong> {user.role}</p>
                            <p><strong>User ID:</strong> {user.id}</p>
                            <button
                                onClick={handleLogout}
                                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <p className="text-gray-500">Not logged in</p>
                    )}
                </div>

                {/* Google OAuth Test */}
                <div className="bg-white shadow rounded-lg p-6 mb-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Google OAuth Test</h2>
                    
                    {!user ? (
                        <div className="space-y-4">
                            <p className="text-gray-600 mb-4">
                                Click the button below to test Google OAuth authentication:
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-4">
                                <GoogleAuthButton
                                    onSuccess={handleGoogleSuccess}
                                    onError={handleGoogleError}
                                    size="medium"
                                    text="Test Google OAuth"
                                />
                                
                                <a
                                    href="/api/auth/google"
                                    className="inline-flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 bg-gray-50 hover:bg-gray-100 transition-colors min-w-[200px]"
                                >
                                    Direct OAuth Link
                                </a>
                            </div>
                        </div>
                    ) : (
                        <p className="text-green-600">✅ You are already authenticated with Google!</p>
                    )}
                </div>

                {/* OAuth Account Manager */}
                {user && <OAuthAccountManager />}

                {/* Test Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-blue-900 mb-3">Test Instructions</h3>
                    <div className="text-sm text-blue-800 space-y-2">
                        <p><strong>1. Google Cloud Console Setup:</strong></p>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Authorized JavaScript origins: <code>http://localhost:3000</code> and <code>http://localhost:5000</code></li>
                            <li>Authorized redirect URIs:</li>
                            <ul className="list-disc list-inside ml-4">
                                <li><code>http://localhost:5000/api/auth/google/callback</code></li>
                                <li><code>http://localhost:3000/auth/success</code></li>
                                <li><code>http://localhost:3000/auth/error</code></li>
                            </ul>
                        </ul>
                        
                        <p className="mt-4"><strong>2. Environment Variables:</strong></p>
                        <ul className="list-disc list-inside ml-4">
                            <li>✅ GOOGLE_CLIENT_ID is configured</li>
                            <li>✅ GOOGLE_CLIENT_SECRET is configured</li>
                            <li>✅ GOOGLE_REDIRECT_URI is configured</li>
                        </ul>
                        
                        <p className="mt-4"><strong>3. Test Flow:</strong></p>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Click "Test Google OAuth" button</li>
                            <li>You should be redirected to Google's consent screen</li>
                            <li>After granting permission, you'll be redirected back</li>
                            <li>Check this page for success/error messages</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OAuthTestPage;
