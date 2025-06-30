import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import OAuthLogin from '../components/OAuthLogin/OAuthLogin';
import { useNotifications } from '../components/notifications/NotificationSystem';

const LoginPage: React.FC = () => {
    const [emailOrUsername, setEmailOrUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { login, user, setUser } = useAuth();
    const { addNotification } = useNotifications();

    // Redirect if already logged in
    React.useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(emailOrUsername, password);
            addNotification('success', 'Login successful! Welcome back.');
            navigate('/'); // Navigate to home after successful login
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to log in. Please check your credentials.';
            setError(errorMessage);
            addNotification('error', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthSuccess = (userData: any) => {
        setUser(userData);
        addNotification('success', 'Login successful! Welcome back.');
        navigate('/');
    };

    const handleOAuthError = (errorMessage: string) => {
        setError(errorMessage);
        addNotification('error', errorMessage);
    };    return (
        <div style={{ 
            padding: 'clamp(1rem, 2vw, 2rem)', 
            maxWidth: 'min(400px, 90vw)', 
            margin: 'clamp(1rem, 3vw, 2rem) auto',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            width: '100%'
        }}>
            <h2 style={{ 
                textAlign: 'center', 
                marginBottom: '1.5rem',
                fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)'
            }}>Login to YourSkopje</h2>
            
            <form onSubmit={handleSubmit}>                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Email or Username
                    </label>                    <input 
                        type="text" 
                        value={emailOrUsername} 
                        onChange={(e) => setEmailOrUsername(e.target.value)} 
                        required 
                        disabled={loading}
                        placeholder="Enter your email or username"
                        style={{
                            width: '100%',
                            padding: 'clamp(0.625rem, 1.5vw, 0.75rem)',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                            minHeight: '44px'
                        }}
                    />
                </div><div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Password
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: 'clamp(0.625rem, 1.5vw, 0.75rem)',
                                paddingRight: '2.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                                minHeight: '44px'
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: 'absolute',
                                right: '0.5rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                color: '#666',
                                padding: '0.25rem'
                            }}
                        >
                            {showPassword ? '👁️' : '👁️‍🗨️'}
                        </button>
                    </div>
                </div>

                {error && (
                    <div style={{ 
                        color: 'red', 
                        marginBottom: '1rem',
                        padding: '0.5rem',
                        backgroundColor: '#fee',
                        border: '1px solid #fcc',
                        borderRadius: '4px'
                    }}>
                        {error}
                    </div>
                )}                <button 
                    type="submit" 
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: 'clamp(0.625rem, 1.5vw, 0.75rem)',
                        backgroundColor: loading ? '#ccc' : '#FECD1A',
                        color: '#222831',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                        fontWeight: 'bold',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        minHeight: '44px'
                    }}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <Link 
                        to="/forgot-password" 
                        style={{ 
                            color: '#D72323', 
                            textDecoration: 'none',
                            fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)'
                        }}
                    >
                        Forgot your password?
                    </Link>
                </div>
            </form>            <OAuthLogin 
                onSuccess={handleOAuthSuccess}
                onError={handleOAuthError}
            />
            
            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <p style={{ color: '#666', fontSize: '0.9rem', margin: '0 0 0.5rem 0' }}>
                    Don't have an account?
                </p>
                <Link 
                    to="/register" 
                    style={{ 
                        color: '#D72323', 
                        textDecoration: 'none',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                    }}
                >
                    Create Account
                </Link>
            </div>
        </div>
    );
};

export default LoginPage;