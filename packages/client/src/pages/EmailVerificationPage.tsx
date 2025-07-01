import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authAPI } from '../services/apiService';

const EmailVerificationPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const token = searchParams.get('token');

    useEffect(() => {
        const verifyEmail = async () => {
            if (!token) {
                setError('Invalid verification link');
                setLoading(false);
                return;
            }

            try {
                const response = await authAPI.verifyEmail(token);
                setSuccess(response.data.message || 'Email verified successfully!');
            } catch (err: any) {
                setError(err.response?.data?.message || 'Email verification failed');
            } finally {
                setLoading(false);
            }
        };

        verifyEmail();
    }, [token]);

    if (loading) {
        return (
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '60vh',
                flexDirection: 'column'
            }}>
                <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    border: '3px solid #f3f3f3',
                    borderTop: '3px solid #D72323',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginBottom: '1rem'
                }} />
                <p style={{ color: '#666', fontSize: '1.1rem' }}>Verifying your email...</p>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ 
            padding: '2rem', 
            maxWidth: '500px', 
            margin: '2rem auto',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            textAlign: 'center'
        }}>
            {success ? (
                <>
                    <div style={{ 
                        fontSize: '3rem', 
                        marginBottom: '1rem' 
                    }}>
                        ✅
                    </div>
                    <h2 style={{ 
                        color: '#22c55e', 
                        marginBottom: '1rem' 
                    }}>
                        Email Verified!
                    </h2>
                    <div style={{ 
                        color: 'green', 
                        marginBottom: '2rem',
                        padding: '1rem',
                        backgroundColor: '#d4edda',
                        border: '1px solid #c3e6cb',
                        borderRadius: '4px'
                    }}>
                        {success}
                    </div>
                    <p style={{ 
                        marginBottom: '2rem', 
                        color: '#666',
                        lineHeight: '1.6'
                    }}>
                        Welcome to YourSkopje! Your account is now active and you can start exploring events and creating your own.
                    </p>
                    <Link
                        to="/login"
                        style={{
                            display: 'inline-block',
                            padding: '0.75rem 2rem',
                            backgroundColor: '#D72323',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            margin: '0 0.5rem'
                        }}
                    >
                        Sign In Now
                    </Link>
                    <Link
                        to="/"
                        style={{
                            display: 'inline-block',
                            padding: '0.75rem 2rem',
                            backgroundColor: '#6b7280',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            margin: '0 0.5rem'
                        }}
                    >
                        Browse Events
                    </Link>
                </>
            ) : (
                <>
                    <div style={{ 
                        fontSize: '3rem', 
                        marginBottom: '1rem' 
                    }}>
                        ❌
                    </div>
                    <h2 style={{ 
                        color: '#ef4444', 
                        marginBottom: '1rem' 
                    }}>
                        Verification Failed
                    </h2>
                    <div style={{ 
                        color: 'red', 
                        marginBottom: '2rem',
                        padding: '1rem',
                        backgroundColor: '#fee',
                        border: '1px solid #fcc',
                        borderRadius: '4px'
                    }}>
                        {error}
                    </div>
                    <p style={{ 
                        marginBottom: '2rem', 
                        color: '#666',
                        lineHeight: '1.6'
                    }}>
                        This could happen if the verification link has expired or has already been used. 
                        You can request a new verification email or contact support if you continue to have issues.
                    </p>
                    <Link
                        to="/register"
                        style={{
                            display: 'inline-block',
                            padding: '0.75rem 2rem',
                            backgroundColor: '#D72323',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            margin: '0 0.5rem'
                        }}
                    >
                        Register Again
                    </Link>
                    <Link
                        to="/"
                        style={{
                            display: 'inline-block',
                            padding: '0.75rem 2rem',
                            backgroundColor: '#6b7280',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            margin: '0 0.5rem'
                        }}
                    >
                        Go Home
                    </Link>
                </>
            )}
        </div>
    );
};

export default EmailVerificationPage;
