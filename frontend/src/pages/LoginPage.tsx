import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import OAuthLogin from '../components/OAuthLogin/OAuthLogin';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login, user, setUser } = useAuth();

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
            await login(email, password);
            navigate('/'); // Navigate to home after successful login
        } catch (err: any) {
            setError(err.message || 'Failed to log in. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthSuccess = (userData: any) => {
        setUser(userData);
        navigate('/');
    };

    const handleOAuthError = (errorMessage: string) => {
        setError(errorMessage);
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
            
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Email
                    </label>                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: 'clamp(0.625rem, 1.5vw, 0.75rem)',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                            minHeight: '44px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Password
                    </label>                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: 'clamp(0.625rem, 1.5vw, 0.75rem)',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                            minHeight: '44px'
                        }}
                    />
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
            </form>

            <OAuthLogin 
                onSuccess={handleOAuthSuccess}
                onError={handleOAuthError}
            />            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    Registration is currently disabled. Please contact support if you need an account.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;