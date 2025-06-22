import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/apiService';

const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await authAPI.forgotPassword(email);
            setSuccess(response.data.message || 'Password reset instructions sent to your email');
            setEmail('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to send reset email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            padding: '2rem', 
            maxWidth: '400px', 
            margin: '2rem auto',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Forgot Password</h2>
            <p style={{ 
                textAlign: 'center', 
                color: '#666', 
                marginBottom: '2rem',
                lineHeight: '1.5'
            }}>
                Enter your email address and we'll send you instructions to reset your password.
            </p>

            {success && (
                <div style={{ 
                    color: 'green', 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#d4edda',
                    border: '1px solid #c3e6cb',
                    borderRadius: '4px',
                    textAlign: 'center'
                }}>
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Email Address
                    </label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        disabled={loading}
                        placeholder="Enter your email address"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '1rem'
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
                    {loading ? 'Sending...' : 'Send Reset Instructions'}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <p style={{ marginBottom: '0.5rem' }}>
                    Remember your password? <Link to="/login">Sign in here</Link>
                </p>
                <p>
                    Don't have an account? <Link to="/register">Create one here</Link>
                </p>
            </div>

            {success && (
                <div style={{ 
                    marginTop: '1.5rem', 
                    padding: '1rem', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    color: '#666'
                }}>
                    <p style={{ margin: 0, fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        📧 Check your email
                    </p>
                    <p style={{ margin: 0 }}>
                        If an account with that email exists, you'll receive password reset instructions. 
                        The link will expire in 1 hour for security.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ForgotPasswordPage;
