import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/apiService';

const ResetPasswordPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const token = searchParams.get('token');

    useEffect(() => {
        if (!token) {
            setError('Invalid reset link. Please request a new password reset.');
        }
    }, [token]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!token) {
            setError('Invalid reset token');
            return;
        }

        // Validate passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password length
        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            const response = await authAPI.resetPassword(token, password);
            setSuccess(response.data.message || 'Password reset successful!');
            // Redirect to login after 3 seconds
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to reset password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div style={{ 
                padding: '2rem', 
                maxWidth: '400px', 
                margin: '2rem auto',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
                <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>Invalid Reset Link</h2>
                <p style={{ color: '#666', marginBottom: '2rem' }}>
                    This password reset link is invalid or has expired. Please request a new one.
                </p>
                <Link
                    to="/forgot-password"
                    style={{
                        display: 'inline-block',
                        padding: '0.75rem 2rem',
                        backgroundColor: '#D72323',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                    }}
                >
                    Request New Reset
                </Link>
            </div>
        );
    }

    if (success) {
        return (
            <div style={{ 
                padding: '2rem', 
                maxWidth: '400px', 
                margin: '2rem auto',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h2 style={{ color: '#22c55e', marginBottom: '1rem' }}>Password Reset Successful!</h2>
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
                <p style={{ color: '#666', marginBottom: '2rem' }}>
                    You will be redirected to the login page in a few seconds...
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
                        fontWeight: 'bold'
                    }}
                >
                    Sign In Now
                </Link>
            </div>
        );
    }

    return (
        <div style={{ 
            padding: '2rem', 
            maxWidth: '400px', 
            margin: '2rem auto',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Reset Your Password</h2>
            <p style={{ 
                textAlign: 'center', 
                color: '#666', 
                marginBottom: '2rem',
                lineHeight: '1.5'
            }}>
                Enter your new password below. Make sure it's strong and secure!
            </p>

            <form onSubmit={handleSubmit}>                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        New Password
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            disabled={loading}
                            minLength={6}
                            placeholder="Enter new password"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                paddingRight: '2.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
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
                    <small style={{ color: '#666', fontSize: '0.8rem' }}>
                        Minimum 6 characters
                    </small>
                </div>                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Confirm New Password
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type={showConfirmPassword ? "text" : "password"} 
                            value={confirmPassword} 
                            onChange={(e) => setConfirmPassword(e.target.value)} 
                            required 
                            disabled={loading}
                            placeholder="Confirm new password"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                paddingRight: '2.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                            {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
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
                )}

                <button 
                    type="submit" 
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: loading ? '#ccc' : '#D72323',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Resetting Password...' : 'Reset Password'}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <p>
                    Remember your password? <Link to="/login">Sign in here</Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
